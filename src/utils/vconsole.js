import Vconsole from "vconsole";

console.log(process.env, process.env.NODE_ENV);
if (process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "uat") {
  console.log("你正在使用" + process.env.NODE_ENV + "环境");
  new Vconsole();
}
