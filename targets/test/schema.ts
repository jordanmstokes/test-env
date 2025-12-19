import { TargetSchema } from '@metis/schema/TargetSchema'

const script: TargetSchema['script'] = async (context) => {
  // await context.sleep(3000)
  // throw new Error('Test target script failed!')
}

const TestTarget = new TargetSchema({
  _id: 'test',
  name: 'Test Target',
  description: 'A test target in ASCOT.',
  script,
  args: [],
})

export default TestTarget
