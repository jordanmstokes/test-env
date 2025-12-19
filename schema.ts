const TestEnv = new TargetEnvSchema({
  name: 'Test Env 1',
  description: 'This is a test environment.',
  version: '1.0.0',
})

TestEnv.on('environment-setup', (context) => {
  return new Promise<void>(async (resolve, reject) => {
    console.log(`Setting up "Test Env 1" for "${context.mission.name}"...`)
    await context.sleep(3000)
    reject(new Error('Setup failed!'))
    resolve()
  })
})

TestEnv.on('environment-teardown', (context) => {
  return new Promise<void>(async (resolve, reject) => {
    console.log(`Tearing down "Test Env 1" for "${context.mission.name}"...`)
    resolve()
  })
})

export default TestEnv
