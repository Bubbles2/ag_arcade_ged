import { logger ,consoleTransport, fileAsyncTransport,transportFunctionType } from "react-native-logs";

type fileTransportProp =  {
  msg: any;
  rawMsg: any;
  level: {
      severity: number;
      text: string;
  };
  extension?: string | null | undefined;
  options?: any;
}


const config = {
    levels: {
      debug: 0,
      info: 1,
      warn: 2,
      error: 3,
    },
    severity: __DEV__ ? "debug" : "error",
    transport: consoleTransport ,
    enabledExtensions: ["ResultScreen", "LoginScreen","SearchScreen","ViewerScreen"],
    transportOptions: {
      colors: {
        info: "blueBright",
        warn: "yellowBright",
        error: "redBright",
      },
    },

  };

export default logger.createLogger<"debug" | "info" | "war" | "error">(config);