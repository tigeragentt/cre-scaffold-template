import {
  CronCapability, 
  handler, 
  Runner, 
  type Runtime
} from '@chainlink/cre-sdk';

// ---------- Config ----------
export type Config = {
  schedule: string;
};

// ---------- Handlers ----------
export const onCronTrigger = (runtime: Runtime<Config>): string => {
  runtime.log("Hello world! Workflow triggered.");
  return "Hello world!";
};

// ---------- Init ----------
export const initWorkflow = (config: Config) => {
  const cron = new CronCapability();

  return [
    handler(
      cron.trigger(
        { schedule: config.schedule }
      ),
      onCronTrigger
    ),
  ];
};
