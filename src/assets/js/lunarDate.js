import { Solar, SolarMonth, Lunar, LunarYear, LunarMonth } from 'lunar-javascript';

const chineseNumber = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"]
const chineseMonth = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "冬月", "腊月"]

// 初始化时分
export let hourList = []
export let minuteList = []

for (let index = 0; index < 60; index++) {
    minuteList.push({
        text: `${index < 10 ? '0' + index : index}分`,
        value: index
    })
}

for (let index = 0; index < 24; index++) {
    hourList.push({
        text: `${index < 10 ? '0' + index : index}时`,
        value: index,
        children: minuteList
    })

}

// 区间 value 为小时 分 默认 0
export let HMSection = [{
    text: "时辰未知",
    value: 0
}, {
    text: "00:00-00:59早子",
    value: 0
}, {
    text: "01:00-01:59丑",
    value: 1
}, {
    text: "02:00-02:59丑",
    value: 2
}, {
    text: "03:00-03:59寅",
    value: 3
}, {
    text: "04:00-04:59寅",
    value: 4
}, {
    text: "05:00-05:59卯",
    value: 5
}, {
    text: "06:00-06:59卯",
    value: 6
}, {
    text: "07:00-07:59辰",
    value: 7
}, {
    text: "08:00-08:59辰",
    value: 8
}, {
    text: "09:00-09:59巳",
    value: 9
}, {
    text: "10:00-10:59巳",
    value: 10
}, {
    text: "11:00-11:59午",
    value: 11
}, {
    text: "12:00-12:59午",
    value: 12
}, {
    text: "13:00-13:59未",
    value: 13
}, {
    text: "14:00-14:59未",
    value: 14
}, {
    text: "15:00-15:59申",
    value: 15
}, {
    text: "16:00-16:59申",
    value: 16
}, {
    text: "17:00-17:59酉",
    value: 17
}, {
    text: "18:00-18:59酉",
    value: 18
}, {
    text: "19:00-19:59戌",
    value: 19
}, {
    text: "20:00-20:59戌",
    value: 20
}, {
    text: "21:00-21:59亥",
    value: 21
}, {
    text: "22:00-22:59亥",
    value: 22
}, {
    text: "23:00-23:59晚子",
    value: 23
},]

/**
 * @param {*} min 最小年份
 * @param {*} max 最大年份
 */
export function getYearList(min = 1920, max = 2050) {
    let yearList = []
    for (let index = min; index <= max; index++) {
        yearList.push({
            text: `${index}年`,
            value: index
        })
    }
    return yearList
}

/**
 * 获取农历月
 * @param {*} year 年份
 */
export function getLunarMonthList(year) {
    // 判断是否有润月
    let lunarYear = LunarYear.fromYear(year);
    let leapMonth = lunarYear.getLeapMonth()
    let monthList = chineseMonth.map((el, index) => {
        return {
            text: el,
            value: index + 1
        }
    })
    // 如果为闰月描述需要插入
    if (leapMonth > 0) {
        monthList.splice(leapMonth, 0, {
            text: `闰${chineseNumber[leapMonth - 1]}月`,
            value: -leapMonth
        })
    }
    return monthList
}

/**
 * 获取农历天
 * @param {*} year 年份
 * @param {*} month 月份
 */
export function getLunarDayList(year, month) {
    let lunarMonth = LunarMonth.fromYm(year, month);
    let size = lunarMonth.getDayCount()
    // 获取一号的日期
    const lunar = Lunar.fromYmd(year, month, 1)

    let lunarDayList = []
    lunarDayList.push({
        text: lunar.getDayInChinese(),
        value: 1
    })
    for (let i = 1; i < size; i++) {
        // 下一天
        const d = lunar.next(i)
        let lunarDay = d.getDayInChinese()
        lunarDayList.push({
            text: lunarDay,
            value: i + 1
        })
    }
    return lunarDayList
}

// 转化阳历时间戳 
export function getSolarTime(year, month, day, hour, minute, second = 0) {
    let lunar = Lunar.fromYmdHms(year, month, day, hour, minute, second);
    let solar = lunar.getSolar().toYmdHms();
    let ndate = new Date(solar)
    let nyear = ndate.getFullYear()
    let nmonth = ndate.getMonth()
    let nday = ndate.getDate()
    let nhour = ndate.getHours()
    let nminute = ndate.getMinutes()
    let nsecond = ndate.getSeconds()
    // 防止夏令时影响时间戳 UTC 减去 8小时
    return Date.UTC(nyear, nmonth, nday, nhour, nminute, nsecond) - 28800000
}

// 阴历转化阳历
export function getSolarTimeStr(year, month, day, hour, minute = 0, second = 0) {
    let lunar = Lunar.fromYmdHms(year, month, day, hour, minute, second);
    let solar = lunar.getSolar().toYmdHms();
    return solar
}

// 阳历转化阴历
export function getLunarTimeStr(year, month, day, hour, minute = 0, second = 0) {
    let solar = Solar.fromYmdHms(year, month, day, hour, minute, second);
    let lunar = solar.getLunar();
    let lyear = lunar.getYear()
    let lmonth = lunar.getMonthInChinese()
    let lday = lunar.getDayInChinese()
    if (hour < 9) {
        hour = `0${hour}`
    }
    if (minute < 9) {
        minute = `0${minute}`
    }
    let date = `${lyear}年${lmonth}月${lday} ${hour}时${minute}分`
    return date
}

// 阴历转化阳历 只取年月日
export function getSolarTimeYYD(year, month, day, hour = 0, minute = 0, second = 0) {
    let lunar = Lunar.fromYmdHms(year, month, day, hour, minute, second);
    let solar = lunar.getSolar();
    let y = solar.getYear()
    let m = solar.getMonth()
    let d = solar.getDay()
    return `${y}年${m}月${d}日`
}

// 阳历转化阴历 只取年月日
export function getLunarTimeYYD(year, month, day, hour = 0, minute = 0, second = 0) {
    let solar = Solar.fromYmdHms(year, month, day, hour, minute, second);
    let lunar = solar.getLunar();
    let lyear = lunar.getYear()
    let lmonth = lunar.getMonthInChinese()
    let lday = lunar.getDayInChinese()

    let date = `${lyear}年${lmonth}月${lday}`
    return date
}


/**
 * 获取公历月
 */
export let solarMonthList = []

for (let index = 1; index <= 12; index++) {
    solarMonthList.push({
        text: `${index}月`,
        value: index,
    })

}

/**
 * 获取公历天
 * @param {*} year 年份
 * @param {*} month 月份
 */
export function getSolarDayList(year, month) {
    let solarMonth = SolarMonth.fromYm(year, month);
    let size = solarMonth.getDays()

    return size.map(el => {
        let nday = el.getDay()
        return {
            text: `${nday}日`,
            value: nday
        }
    })
}

// 转化时间戳 
// 符合日期格式即可
export function getTime(time) {
    let ndate = new Date(time)
    let nyear = ndate.getFullYear()
    let nmonth = ndate.getMonth()
    let nday = ndate.getDate()
    let nhour = ndate.getHours()
    let nminute = ndate.getMinutes()
    let nsecond = ndate.getSeconds()
    // 防止夏令时影响时间戳 UTC 减去 8小时
    return Date.UTC(nyear, nmonth, nday, nhour, nminute, nsecond) - 28800000
}