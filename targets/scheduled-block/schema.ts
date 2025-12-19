const script: TargetSchema['script'] = async (context) => {
  // Extract the arguments from the effect.
  const { nodeMetadata, delaySeconds } = context.effect.args
  const { forceKey, nodeKey } = nodeMetadata as TNodeMetadata

  const countdown = async (seconds: number) => {
    await context.sleep(1000)

    if (seconds < 0) {
      context.blockNode({ forceKey, nodeKey })
    } else {
      context.sendOutput('Blocking node in ' + seconds + ' second(s)...')
      await countdown(seconds - 1)
    }
  }

  await countdown(delaySeconds)
}

const ScheduleBlock = new TargetSchema({
  _id: 'scheduled-block',
  name: 'Scheduled Block',
  description: 'Have a node be blocked after x seconds.',
  script,
  args: [
    {
      type: 'node',
      _id: 'nodeMetadata',
      name: 'Node',
      required: true,
      groupingId: 'main',
    },
    {
      type: 'number',
      _id: 'delaySeconds',
      name: 'Delay (seconds)',
      required: true,
      default: 3,
      groupingId: 'main',
    },
  ],
})

export default ScheduleBlock
