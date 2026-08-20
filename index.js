//引用 Node.js 内置的读取输入模块
const readline = require('readline');//require是为我设置的readline加装了一套工具

const rl = readline.createInterface({//我调用了readline工具箱里面的工具createInterface来创造一个输入输出接口
    input: process.stdin,//用来接收我input（我在键盘打的字）我们通过rl来跟底层代码交流
    output: process.stdout//用来输出用户在input里面打出的内容返回到屏幕上
    //这两个方法是程序和终端的输入输出管道，用来传递我输入的字和程序输出的字
});

rl.question("请输入你的名字:" ,(name)=>{//我用调用了rl里面的question创造了一个向用户提问的方法，用户可以进行输入数据来跟我交流
    const now = new Date();//创造一个当前的时间对象
    const time = now.toLocaleString();//将时间转化成字符串
    console.log(`\n欢迎你，${name}!`);//显示用户输出的内容
    console.log(`当前时间是:${time}`);//显示了当前的时间
    console.log(now.getDate()+','+now.getFullYear()+','+now.getHours()+','+now.getMonth());
    //分别调用了当前的天数、年份、小时、月份(从0开始算)实际是8月
});