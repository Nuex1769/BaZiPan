/* eslint-disable */
import { Solar, Lunar, LunarUtil, LunarYear } from "lunar-javascript";

/** 天干序列 */
const tianganSeq = "甲乙丙丁戊己庚辛壬癸";
/** 地支序列 */
const dizhiSeq = "子丑寅卯辰巳午未申酉戌亥";
/** 五行纳音 */
const nayinMap = {
    "甲子": "海中金",
    "乙丑": "海中金",
    "丙寅": "炉中火",
    "丁卯": "炉中火",
    "戊辰": "大林木",
    "己巳": "大林木",
    "庚午": "路旁土",
    "辛未": "路旁土",
    "壬申": "剑锋金",
    "癸酉": "剑锋金",
    "甲戌": "山头火",
    "乙亥": "山头火",
    "丙子": "涧下水",
    "丁丑": "涧下水",
    "戊寅": "城头土",
    "己卯": "城头土",
    "庚辰": "白腊金",
    "辛巳": "白腊金",
    "壬午": "杨柳木",
    "癸未": "杨柳木",
    "甲申": "泉中水",
    "乙酉": "泉中水",
    "丙戌": "屋上土",
    "丁亥": "屋上土",
    "戊子": "霹雳火",
    "己丑": "霹雳火",
    "庚寅": "松柏木",
    "辛卯": "松柏木",
    "壬辰": "长流水",
    "癸巳": "长流水",
    "甲午": "砂石金",
    "乙未": "砂石金",
    "丙申": "山下火",
    "丁酉": "山下火",
    "戊戌": "平地木",
    "己亥": "平地木",
    "庚子": "壁上土",
    "辛丑": "壁上土",
    "壬寅": "金箔金",
    "癸卯": "金箔金",
    "甲辰": "覆灯火",
    "乙巳": "覆灯火",
    "丙午": "天河水",
    "丁未": "天河水",
    "戊申": "大驿土",
    "己酉": "大驿土",
    "庚戌": "钗钏金",
    "辛亥": "钗钏金",
    "壬子": "桑柘木",
    "癸丑": "桑柘木",
    "甲寅": "大溪水",
    "乙卯": "大溪水",
    "丙辰": "沙中土",
    "丁巳": "沙中土",
    "戊午": "天上火",
    "己未": "天上火",
    "庚申": "石榴木",
    "辛酉": "石榴木",
    "壬戌": "大海水",
    "癸亥": "大海水",
};

/** 藏干表（地支 映射 天干） */
const cangganMap = {
    "寅": ["甲", "丙", "戊"],
    "卯": ["乙"],
    "辰": ["戊", "乙", "癸"],
    "巳": ["丙", "庚", "戊"],

    "午": ["丁", "己"],
    "未": ["己", "丁", "乙"],
    "申": ["庚", "壬", "戊"],
    "酉": ["辛"],

    "戌": ["戊", "辛", "丁"],
    "亥": ["壬", "甲", "戊"],
    "子": ["癸"],
    "丑": ["己", "癸", "辛"]
};

const jielings = ["立春", "惊蛰", "清明", "立夏", "芒种", "小暑", "立秋", "白露", "寒露", "立冬", "大雪", "小寒"];

const renyuanMap = {
    "立春": { // "雨水"
        // 寅月 立春后戊土七日，丙火七日，甲木十六日
        names: ["戊土", "丙火", "甲木"],
        days: [7, 7, 16]
    },
    "惊蛰": { // "春分"
        // 卯月 惊蛰后甲木十日，乙木二十日
        names: ["甲木", "乙木"],
        days: [10, 20]
    }
    , "清明": { // "谷雨"
        // 辰月 清明后乙木九日，癸水三日，戊土十八日
        names: ["乙木", "癸水", "戊土"],
        days: [9, 3, 18]
    }
    , "立夏": { // "小满"
        // 巳月 立夏后戊土五日，庚金九日，丙火十六日
        names: ["戊土", "庚金", "丙火"],
        days: [5, 9, 16]
    }
    , "芒种": { // "夏至"
        // 午月 芒种后丙火十日，己土九日，丁火十一日
        names: ["丙火", "己土", "丁火"],
        days: [10, 9, 11]
    }
    , "小暑": { // "大暑"
        // 未月 小暑后丁火九日，乙木三日，己土十八日
        names: ["丁火", "乙木", "己土"],
        days: [9, 3, 18]
    }
    , "立秋": { // "处暑"
        // 申月 立秋后戊土十日，壬水三日，庚金十七日
        names: ["戊土", "壬水", "庚金"],
        days: [10, 3, 17]
    }
    , "白露": { // "秋分"
        // 酉月 白露后庚金十日，辛金二十日
        names: ["庚金", "辛金"],
        days: [10, 20]
    }
    , "寒露": { // "霜降"
        // 戌月 寒露后辛金九日，丁火三日，戊土十八日
        names: ["辛金", "丁火", "戊土"],
        days: [9, 3, 18]
    }
    , "立冬": { // "小雪"
        // 亥月 立冬后戊土七日，甲木五日，壬水十八日
        names: ["戊土", "甲木", "壬水"],
        days: [7, 5, 18]
    }
    , "大雪": { // "冬至"
        // 子月 大雪后壬水十日，癸水二十日
        names: ["壬水", "癸水"],
        days: [10, 20]
    }
    , "小寒": { // "大寒"
        // 丑月 小寒后癸水九日，辛金三日，己土十八日
        names: ["癸水", "辛金", "己土"],
        days: [9, 3, 18]
    }
}

/**
 * 计算干支所属的五行属性
 * @param {String} tgOrDz 天干或地支（仅限单个字符）
 * @returns 金木水火土 之一
 */
function wx(tgOrDz) {
    // 寅卯 属木、巳午 属火、申酉 属金、亥子 属水、辰戍丑未 属土
    switch (tgOrDz) {
        case "甲": case "乙": case "寅": case "卯": return "木";
        case "丙": case "丁": case "巳": case "午": return "火";
        case "戊": case "己": case "辰": case "未": case "戌": case "丑": return "土";
        case "庚": case "辛": case "申": case "酉": return "金";
        case "壬": case "癸": case "亥": case "子": return "水";
        default: throw Error("无效的干支属性：" + tgOrDz);
    };
}

function n2(num) {
    return num <= 9 ? "0" + num : num;
}

function formatCnLunar(lunar) {
    let sb = lunar.getYear() + "年";
    let month = lunar.getMonth();
    if (month < 0) { // 负数表示闰月
        sb += "闰";
    }
    return sb + n2(Math.abs(lunar.getMonth())) + "月"
        + n2(lunar.getDay()) + "日"
        + n2(lunar.getHour()) + "时"
        + n2(lunar.getMinute()) + "分";
}

function formatSolar(s) {
    return s.getYear() + "年" + n2(s.getMonth()) + "月" + n2(s.getDay()) + "日" + n2(s.getHour()) + "时" + n2(s.getMinute()) + "分";
}

/**
 * "XX天YY小时"
 */
function formatDiff(minutes) {
    let days = Math.floor(minutes / (60 * 24)), hours = Math.floor(minutes % (60 * 24) / 60); // TODO 小时数要不要四舍五入？
    return days + '天' + hours + "小时";
}

/**
 * "2023-07-01 12:12"
 */
function formatYmdHm(solar) {
    return solar.getYear() + "-" + n2(solar.getMonth()) + "-" + n2(solar.getDay())
        + " " + n2(solar.getHour()) + ":" + n2(solar.getMinute())
}

function withNayin(ganzhi) {
    return ganzhi + "（" + nayinMap[ganzhi] + "）";
}

function nayinWuxing(ganzhi) {
    let nayin = nayinMap[ganzhi];
    return nayin.charAt(2);
}

/**
     * 计算每位上的数字之和，例如 1991 => 1+9+9+1 = 20
     */
function sumDigits(n) {
    let sum = 0;
    do {
        sum += n % 10;
        n /= 10;
    } while (n > 0);
    return sum;
}

/**
 * 如果 `val` 超过 `bound`，就减去 `bound`
 */
function minusIfGt(val, bound) {
    return val > bound ? val - bound : val;
}

/**
 * 将 地支 序号 转为 数字
 *
 * @param seq 按照 子丑寅卯辰巳午未申酉戌亥 的标准序号来，子是1、亥是12
 * @return 寅、卯、辰、巳、午、未、申、酉、戌、亥、子、丑
 * ======> 1、 2、 3、 4、 5、 6、7、 8、 9、10、11、12
 */
function dizhiNumber(seq) {
    // 寅、卯 是 1、2，子、丑是 11、12
    seq -= 2;
    return seq <= 0 ? seq + 12 : seq;
}

/**
 * 根据数字返回对应的地支
 * <p>
 * 寅、卯、辰、巳、午、未……
 * 1、2、3、4、5、6……
 */
function dizhiByNumber(n) {
    let seq = n + 2; // 比标准序列偏移了 2 位，所以需要补回来
    return (dizhiSeq + "子丑").substring(seq - 1, seq); // 地支
}

function toSizhu(bazi) {
    let sizhu = new Array(4);
    for (let i = 0; i < sizhu.length; i++) {
        sizhu[i] = bazi[i * 2] + bazi[i * 2 + 1];
    }
    return sizhu;
}

function toCandidates(array) {
    let baziMetas = new Array(array.length);
    let baziOrSizhu = array[0].length == 1;
    for (let i = 0; i < array.length; i++) {
        baziMetas[i] = new BaziMeta(i, baziOrSizhu ? i >> 1 : i, array[i]);
    }
    return baziMetas;
}


const shishenArray = [
    ["比肩", "比"],
    ["劫财", "劫"],
    ["食神", "食"],
    ["伤官", "伤"],
    ["正财", "财"],
    ["偏财", "才"],
    ["正官", "官"],
    ["七杀", "杀"],
    ["正印", "印"],
    ["偏印", "枭"]
];

const shishenMap = {
    '甲': "甲乙丙丁己戊辛庚癸壬",
    '乙': "乙甲丁丙戊己庚辛壬癸",
    '丙': "丙丁戊己辛庚癸壬乙甲",
    '丁': "丁丙己戊庚辛壬癸甲乙",
    '戊': "戊己辛庚癸壬乙甲丁丙",
    '己': "己戊庚辛壬癸甲乙丙丁",
    '庚': "庚辛壬癸乙甲丁丙己戊",
    '辛': "辛庚癸壬甲乙丙丁戊己",
    '壬': "壬癸甲乙丁丙己戊辛庚",
    '癸': "癸壬乙甲丙丁戊己庚辛"
};


/**
 * 根据【十神表】计算对应的 十神
 *
 * @param baseTg 一般是日柱天干（也称为 太极点）
 * @param localTg 四柱对应的天干
 *
 * @returns ["劫财", "劫"]
 */
function calcShishen(baseTg, localTg) {
    let seq = shishenMap[baseTg];
    let index = seq.indexOf(localTg);
    let shishen = shishenArray[index];
    return shishen;
}


const bingWuItems = ["长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养"];
const dingJiItems = ["死", "病", "衰", "帝旺", "临官", "冠带", "沐浴", "长生", "养", "胎", "绝", "墓"];

const $12gongMap = {
    "甲": ["临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养", "长生", "沐浴", "冠带"],
    "乙": ["帝旺", "临官", "冠带", "沐浴", "长生", "养", "胎", "绝", "墓", "死", "病", "衰"],
    "丙": bingWuItems,
    "丁": dingJiItems,
    "戊": bingWuItems,
    "己": dingJiItems,
    "庚": ["绝", "胎", "养", "长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓"],
    "辛": ["胎", "绝", "墓", "死", "病", "衰", "帝旺", "临官", "冠带", "沐浴", "长生", "养"],
    "壬": ["病", "死", "墓", "绝", "胎", "养", "长生", "沐浴", "冠带", "临官", "帝旺", "衰"],
    "癸": ["沐浴", "长生", "养", "胎", "绝", "墓", "死", "病", "衰", "帝旺", "临官", "冠带"]
};

/** 计算长生十二宫 */
function calc12Gong(tg, dzSeqIndex) {
    let dizhiRow = $12gongMap[tg];
    if (typeof dzSeqIndex === 'string') {
        dzSeqIndex = dizhiSeq.indexOf(dzSeqIndex);
    }
    return dizhiRow[dizhiNumber(dzSeqIndex + 1) - 1];
}

/**
     * 真太阳时 与 本地平太阳时的时差（真太阳时 = 本地平太阳时 + 下列时差秒数）
     * http://www.luopan.com.cn/tool/zhentaiyangshi.html
     */
const timeDiffInSecs = [
    -189, // 1月01日-3分9秒
    -218, // 1月02日-3分38秒
    -246, // 1月03日-4分6秒
    -273, // 1月04日-4分33秒
    -301, // 1月05日-5分1秒
    -327, // 1月06日-5分27秒
    -354, // 1月07日-5分54秒
    -380, // 1月08日-6分20秒
    -405, // 1月09日-6分45秒
    -430, // 1月10日-7分10秒
    -455, // 1月11日-7分35秒
    -479, // 1月12日-7分59秒
    -502, // 1月13日-8分22秒
    -525, // 1月14日-8分45秒
    -547, // 1月15日-9分7秒
    -568, // 1月16日-9分28秒
    -589, // 1月17日-9分49秒
    -609, // 1月18日-10分9秒
    -628, // 1月19日-10分28秒
    -647, // 1月20日-10分47秒
    -665, // 1月21日-11分5秒
    -682, // 1月22日-11分22秒
    -698, // 1月23日-11分38秒
    -714, // 1月24日-11分54秒
    -728, // 1月25日-12分8秒
    -742, // 1月26日-12分22秒
    -755, // 1月27日-12分35秒
    -779, // 1月28日-12分59秒
    -790, // 1月29日-13分10秒
    -799, // 1月30日-13分19秒
    -817, // 1月31日-13分37秒
    -824, // 2月01日-13分44秒
    -830, // 2月02日-13分50秒
    -836, // 2月03日-13分56秒
    -841, // 2月04日-14分1秒
    -845, // 2月05日-14分5秒
    -849, // 2月06日-14分9秒
    -851, // 2月07日-14分11秒
    -853, // 2月08日-14分13秒
    -854, // 2月09日-14分14秒
    -855, // 2月10日-14分15秒
    -854, // 2月11日-14分14秒
    -853, // 2月12日-14分13秒
    -851, // 2月13日-14分11秒
    -848, // 2月14日-14分8秒
    -845, // 2月15日-14分5秒
    -841, // 2月16日-14分1秒
    -836, // 2月17日-13分56秒
    -831, // 2月18日-13分51秒
    -824, // 2月19日-13分44秒
    -818, // 2月20日-13分38秒
    -810, // 2月21日-13分30秒
    -802, // 2月22日-13分22秒
    -793, // 2月23日-13分13秒
    -664, // 2月24日-11分4秒
    -774, // 2月25日-12分54秒
    -763, // 2月26日-12分43秒
    -752, // 2月27日-12分32秒
    -741, // 2月28日-12分21秒
    -728, // 2月29日-12分8秒
    -716, // 3月01日-11分56秒
    -703, // 3月02日-11分43秒
    -689, // 3月03日-11分29秒
    -675, // 3月04日-11分15秒
    -661, // 3月05日-11分1秒
    -647, // 3月06日-10分47秒
    -632, // 3月07日-10分32秒
    -616, // 3月08日-10分16秒
    -601, // 3月09日-10分1秒
    -585, // 3月10日-9分45秒
    -568, // 3月11日-9分28秒
    -552, // 3月12日-9分12秒
    -535, // 3月13日-8分55秒
    -518, // 3月14日-8分38秒
    -501, // 3月15日-8分21秒
    -484, // 3月16日-8分4秒
    -466, // 3月17日-7分46秒
    -449, // 3月18日-7分29秒
    -431, // 3月19日-7分11秒
    -413, // 3月20日-6分53秒
    -395, // 3月21日-6分35秒
    -377, // 3月22日-6分17秒
    -358, // 3月23日-5分58秒
    -340, // 3月24日-5分40秒
    -322, // 3月25日-5分22秒
    -304, // 3月26日-5分4秒
    -285, // 3月27日-4分45秒
    -267, // 3月28日-4分27秒
    -249, // 3月29日-4分9秒
    -231, // 3月30日-3分51秒
    -213, // 3月31日-3分33秒
    -196, // 4月01日-3分16秒
    -178, // 4月02日-2分58秒
    -161, // 4月03日-2分41秒
    -144, // 4月04日-2分24秒
    -127, // 4月05日-2分7秒
    -110, // 4月06日-1分50秒
    -93, // 4月07日-1分33秒
    -77, // 4月08日-1分17秒
    -61, // 4月09日-1分1秒
    -46, // 4月10日+0分46秒
    -30, // 4月11日+0分30秒
    -16, // 4月12日+0分16秒
    -1, // 4月13日+0分1秒
    -13, // 4月14日+0分13秒
    -27, // 4月15日+0分27秒
    -41, // 4月16日+0分41秒
    -54, // 4月17日+0分54秒
    66, // 4月18日+1分6秒
    79, // 4月19日+1分19秒
    91, // 4月20日+1分31秒
    102, // 4月21日+1分42秒
    113, // 4月22日+1分53秒
    124, // 4月23日+2分4秒
    134, // 4月24日+2分14秒
    143, // 4月25日+2分23秒
    153, // 4月26日+2分33秒
    161, // 4月27日+2分41秒
    169, // 4月28日+2分49秒
    177, // 4月29日+2分57秒
    184, // 4月30日+3分4秒
    70, // 5月01日+1分10秒
    196, // 5月02日+3分16秒
    201, // 5月03日+3分21秒
    206, // 5月04日+3分26秒
    210, // 5月05日+3分30秒
    217, // 5月06日+3分37秒
    216, // 5月07日+3分36秒
    219, // 5月08日+3分39秒
    220, // 5月09日+3分40秒
    222, // 5月10日+3分42秒
    222, // 5月11日+3分42秒
    222, // 5月12日+3分42秒
    222, // 5月13日+3分42秒
    221, // 5月14日+3分41秒
    219, // 5月15日+3分39秒
    217, // 5月16日+3分37秒
    214, // 5月17日+3分34秒
    211, // 5月18日+3分31秒
    207, // 5月19日+3分27秒
    203, // 5月20日+3分23秒
    198, // 5月21日+3分18秒
    193, // 5月22日+3分13秒
    187, // 5月23日+3分7秒
    181, // 5月24日+3分1秒
    174, // 5月25日+2分54秒
    167, // 5月26日+2分47秒
    159, // 5月27日+2分39秒
    151, // 5月28日+2分31秒
    142, // 5月29日+2分22秒
    133, // 5月30日+2分13秒
    124, // 5月31日+2分4秒
    114, // 6月01日+1分54秒
    104, // 6月02日+1分44秒
    94, // 6月03日+1分34秒
    83, // 6月04日+1分23秒
    72, // 6月05日+1分12秒
    60, // 6月06日+1分0秒
    -48, // 6月07日+0分48秒
    -36, // 6月08日+0分36秒
    -24, // 6月09日+0分24秒
    -12, // 6月10日+0分12秒
    -1, // 6月11日+0分1秒
    -14, // 6月12日+0分14秒
    -39, // 6月13日+0分39秒
    -52, // 6月14日+0分52秒
    -65, // 6月15日-1分5秒
    -78, // 6月16日-1分18秒
    -91, // 6月17日-1分31秒
    -105, // 6月18日-1分45秒
    -117, // 6月19日-1分57秒
    -130, // 6月20日-2分10秒
    -143, // 6月21日-2分23秒
    -156, // 6月22日-2分36秒
    -168, // 6月23日-2分48秒
    -181, // 6月24日-3分1秒
    -193, // 6月25日-3分13秒
    -205, // 6月26日-3分25秒
    -217, // 6月27日-3分37秒
    -229, // 6月28日-3分49秒
    -240, // 6月29日-4分0秒
    -251, // 6月30日-4分11秒
    -262, // 7月01日-4分22秒
    -273, // 7月02日-4分33秒
    -283, // 7月03日-4分43秒
    -293, // 7月04日-4分53秒
    -302, // 7月05日-5分2秒
    -311, // 7月06日-5分11秒
    -320, // 7月07日-5分20秒
    -328, // 7月08日-5分28秒
    -336, // 7月09日-5分36秒
    -343, // 7月10日-5分43秒
    -350, // 7月11日-5分50秒
    -356, // 7月12日-5分56秒
    -362, // 7月13日-6分2秒
    -368, // 7月14日-6分8秒
    -372, // 7月15日-6分12秒
    -376, // 7月16日-6分16秒
    -380, // 7月17日-6分20秒
    -383, // 7月18日-6分23秒
    -385, // 7月19日-6分25秒
    -387, // 7月20日-6分27秒
    -389, // 7月21日-6分29秒
    -389, // 7月22日-6分29秒
    -389, // 7月23日-6分29秒
    -389, // 7月24日-6分29秒
    -388, // 7月25日-6分28秒
    -386, // 7月26日-6分26秒
    -384, // 7月27日-6分24秒
    -381, // 7月28日-6分21秒
    -377, // 7月29日-6分17秒
    -373, // 7月30日-6分13秒
    -368, // 7月31日-6分8秒
    -363, // 8月01日-6分3秒
    -357, // 8月02日-5分57秒
    -351, // 8月03日-5分51秒
    -344, // 8月04日-5分44秒
    -336, // 8月05日-5分36秒
    -328, // 8月06日-5分28秒
    -319, // 8月07日-5分19秒
    -310, // 8月08日-5分10秒
    -300, // 8月09日-5分0秒
    -290, // 8月10日-4分50秒
    -279, // 8月11日-4分39秒
    -267, // 8月12日-4分27秒
    -255, // 8月13日-4分15秒
    -242, // 8月14日-4分2秒
    -229, // 8月15日-3分49秒
    -216, // 8月16日-3分36秒
    -201, // 8月17日-3分21秒
    -187, // 8月18日-3分7秒
    -171, // 8月19日-2分51秒
    -156, // 8月20日-2分36秒
    -140, // 8月21日-2分20秒
    -123, // 8月22日-2分3秒
    -107, // 8月23日-1分47秒
    -89, // 8月24日-1分29秒
    -72, // 8月25日-1分12秒
    -54, // 8月26日+0分54秒
    -35, // 8月27日+0分35秒
    -17, // 8月28日+0分17秒
    -2, // 8月29日+0分2秒
    -21, // 8月30日+0分21秒
    -41, // 8月31日+0分41秒
    60, // 9月01日+1分0秒
    80, // 9月02日+1分20秒
    100, // 9月03日+1分40秒
    121, // 9月04日+2分1秒
    141, // 9月05日+2分21秒
    162, // 9月06日+2分42秒
    183, // 9月07日+3分3秒
    183, // 9月08日+3分3秒
    204, // 9月09日+3分24秒
    225, // 9月10日+3分45秒
    246, // 9月11日+4分6秒
    267, // 9月12日+4分27秒
    288, // 9月13日+4分48秒
    310, // 9月14日+5分10秒
    331, // 9月15日+5分31秒
    353, // 9月16日+5分53秒
    374, // 9月17日+6分14秒
    395, // 9月18日+6分35秒
    417, // 9月19日+6分57秒
    438, // 9月20日+7分18秒
    459, // 9月21日+7分39秒
    480, // 9月22日+8分0秒
    501, // 9月23日+8分21秒
    522, // 9月24日+8分42秒
    542, // 9月25日+9分2秒
    562, // 9月26日+9分22秒
    582, // 9月27日+9分42秒
    602, // 9月28日+10分2秒
    621, // 9月29日+10分21秒
    640, // 9月30日+10分40秒
    659, // 10月01日+10分59秒
    678, // 10月02日+11分18秒
    696, // 10月03日+11分36秒
    696, // 10月04日+11分36秒
    713, // 10月05日+11分53秒
    731, // 10月06日+12分11秒
    748, // 10月07日+12分28秒
    764, // 10月08日+12分44秒
    780, // 10月09日+12分60秒
    796, // 10月10日+13分16秒
    796, // 10月11日+13分16秒
    811, // 10月12日+13分31秒
    825, // 10月13日+13分45秒
    839, // 10月14日+13分59秒
    853, // 10月15日+14分13秒
    866, // 10月16日+14分26秒
    878, // 10月17日+14分38秒
    890, // 10月18日+14分50秒
    901, // 10月19日+15分1秒
    912, // 10月20日+15分12秒
    921, // 10月21日+15分21秒
    931, // 10月22日+15分31秒
    940, // 10月23日+15分40秒
    948, // 10月24日+15分48秒
    955, // 10月25日+15分55秒
    961, // 10月26日+16分1秒
    967, // 10月27日+16分7秒
    972, // 10月28日+16分12秒
    976, // 10月29日+16分16秒
    980, // 10月30日+16分20秒
    982, // 10月31日+16分22秒
    984, // 11月01日+16分24秒
    985, // 11月02日+16分25秒
    985, // 11月03日+16分25秒
    984, // 11月04日+16分24秒
    983, // 11月05日+16分23秒
    981, // 11月06日+16分21秒
    977, // 11月07日+16分17秒
    973, // 11月08日+16分13秒
    969, // 11月09日+16分9秒
    963, // 11月10日+16分3秒
    956, // 11月11日+15分56秒
    949, // 11月12日+15分49秒
    941, // 11月13日+15分41秒
    932, // 11月14日+15分32秒
    922, // 11月15日+15分22秒
    911, // 11月16日+15分11秒
    900, // 11月17日+14分60秒
    887, // 11月18日+14分47秒
    874, // 11月19日+14分34秒
    860, // 11月20日+14分20秒
    846, // 11月21日+14分6秒
    830, // 11月22日+13分50秒
    814, // 11月23日+13分34秒
    797, // 11月24日+13分17秒
    779, // 11月25日+12分59秒
    760, // 11月26日+12分40秒
    741, // 11月27日+12分21秒
    721, // 11月28日+12分1秒
    700, // 11月29日+11分40秒
    678, // 11月30日+11分18秒
    656, // 12月01日+10分56秒
    633, // 12月02日+10分33秒
    609, // 12月03日+10分9秒
    585, // 12月04日+9分45秒
    561, // 12月05日+9分21秒
    535, // 12月06日+8分55秒
    509, // 12月07日+8分29秒
    483, // 12月08日+8分3秒
    456, // 12月09日+7分36秒
    429, // 12月10日+7分9秒
    402, // 12月11日+6分42秒
    374, // 12月12日+6分14秒
    346, // 12月13日+5分46秒
    317, // 12月14日+5分17秒
    288, // 12月15日+4分48秒
    259, // 12月16日+4分19秒
    230, // 12月17日+3分50秒
    201, // 12月18日+3分21秒
    171, // 12月19日+2分51秒
    142, // 12月20日+2分22秒
    112, // 12月21日+1分52秒
    82, // 12月22日+1分22秒
    -52, // 12月23日+0分52秒
    -23, // 12月24日+0分23秒
    -7, // 12月25日+0分7秒
    -37, // 12月26日+0分37秒
    -66, // 12月27日-1分6秒
    -96, // 12月28日-1分36秒
    -125, // 12月29日-2分5秒
    -154, // 12月30日-2分34秒
    -183, // 12月31日-3分3秒
];

function isLeapYear(year) {
    return year % 4 == 0 && year % 100 != 0 || year % 400 == 0;
}

/**
 * 将 平太阳时（基于北京时间） 转为 真太阳时<p>
 * 北京时区的经度是 120°
 * <p>
 * 真太阳时 = 平太阳时 + （当地时间与北京时间的实际时差）
 *
 * @param longitude 出生地的经度 只能是 -180 ~ 180 之间
 */
function toRealSolar(s, longitude) {
    if (longitude == null || longitude == 120) {
        return s;
    }
    // 忽略不同本地时区的影响，直接基于 UTC 时间来计算偏移并取各部分的时间值
    let d = new Date(); // 不能直接使用 Date.UTC( ) 因为 0~99 的 year 会被修正处理
    let year = s.getYear();
    d.setUTCFullYear(year, s.getMonth() - 1, s.getDay());
    d.setUTCHours(s.getHour(), s.getMinute(), 0, 0);
    let dayOfYear = Math.floor((d.getTime() - Date.UTC(year, 0, 1)) / (1000 * 3600 * 24)); // 这里返回的是下标，1月1号将返回 0
    if (!isLeapYear(year) && s.getMonth() > 2) { // 如果不是闰年，且日期大于2月，则要跳过 2月29日 的那一天
        dayOfYear++;
    }
    let newTime = d.getTime() + Math.floor((longitude - 120) * 4 * 60000) + timeDiffInSecs[dayOfYear] * 1000;
    d = new Date(newTime);
    // console.log(d.toGMTString());
    return Solar.fromYmdHms(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds());
}

/**
 * 星运 + 自坐（长生十二宫）
 * 【算法】
 * 星运，根据 日柱天干 + 每柱地支 查表
 * 自坐，根据 每柱天干 + 每柱地支 查表
 *
 * @param rizhuTg 日柱天干
 * @param tg 每柱天干
 * @param dzIndex 每柱地支（索引值）
 */
function addXingyunAndZizuo(node, rizhuTg, tg, dzIndex) {
    node["星运"] = calc12Gong(rizhuTg, dzIndex);
    node["自坐"] = calc12Gong(tg /* 每柱的天干 */, dzIndex /* 每柱的地支 */);
}

/**
 * 藏干 + 副星（十神）
 *
 * @param rg 天干（一般是日柱天干）（太极点）
 * @returns `{ "藏干": ["己", "土", "伤官", "伤"] }`
 */
function addCangganAndFuxing(node, rg, dz) {
    let canggans = cangganMap[dz]; // 根据 地支 计算藏干
    let items = new Array(canggans.length);
    for (let i = 0; i < canggans.length; i++) {
        let cg = canggans[i];
        // [ 藏干, 五行属性, 副星（十神）, 副星（十神）简写 ]
        let shishen = calcShishen(rg, cg);
        items[i] = [cg, wx(cg), shishen[0], shishen[1]];
    }
    node["藏干"] = items;
}


class BaziMeta {

    constructor(pos, zhuPos, value) {
        this.pos = pos;
        this.zhuPos = zhuPos;
        this.value = value;
    }

}

class QiyunDTO {

    constructor(forward, diffMinutes, months, days, hours, qiyunBegin) {
        this.forward = forward;
        this.diffMinutes = diffMinutes;
        this.months = months;
        this.days = days;
        this.hours = hours;
        this.qiyunBegin = qiyunBegin;
    }

}

function calcQiyun(dto) {
    let prevJie = dto.prevJie, nextJie = dto.nextJie;

    let forward = dto.yangNanYinNv(); // 顺推 还是 逆推

    let baseLunar = dto.baseLunar;
    let solar = baseLunar.getSolar();
    // 与下一节令的分钟数差值
    let minutes = forward ? nextJie.getSolar().subtractMinute(solar) : solar.subtractMinute(prevJie.getSolar());

    // 每3天算1年，每1天算4个月，每6小时（360分钟）算1个月，每1小时算5天，每12分钟算1天，每1分钟算2小时

    let months = Math.floor(minutes / 360); // 月 差值

    let remain = minutes - 360 * months; // 剩余分钟数

    let days = Math.floor(remain / 12); // 天 差值
    remain -= 12 * days;

    let hours = remain * 2; // 小时数差值

    let qiyunBegin = solar;
    if (months > 0) {
        qiyunBegin = qiyunBegin.nextMonth(months);
    }
    if (days > 0) {
        qiyunBegin = qiyunBegin.next(days);
    }
    qiyunBegin = qiyunBegin.nextHour(hours);

    return new QiyunDTO(forward, minutes, months, days, hours, qiyunBegin);
}

class Bazi {

    /**
     *
     * @param {boolean} gender 性别：true=男；false=女
     * @param {Solar} birthday 出生日期（公历）
     * @param {number} longitude 出生地的经度
     */
    constructor(name, gender, birthday, longitude) {
        const me = this;
        /** 姓名 */
        me.name = name;
        /** 性别 */
        me.gender = Boolean(gender);
        /** 公历 */
        me.solar = birthday;
        me.baseSolar = toRealSolar(birthday, longitude);
        /** 经度 */
        me.longitude = longitude;
        /** 农历 */
        me.lunar = me.solar.getLunar();
        /** 农历（真太阳时） */
        me.baseLunar = me.baseSolar.getLunar();

        me.prevJie = me.lunar.getPrevJie();
        me.nextJie = me.lunar.getNextJie();

        me.bazi = me.calcBazi(me.baseLunar);

        me.sizhu = toSizhu(me.bazi);
        me.baziMetas = toCandidates(me.bazi);
        me.sizhuMetas = toCandidates(me.sizhu);

        /** 输出结果 */
        me.result = {};

        window && window.debug && console.log(this);
    }

    /**
     * 指示是否是阳男阴女
     *
     * @return 阳男 或 阴女 返回 true，否则返回 false
     */
    yangNanYinNv() {
        return (this.baseLunar.getYearGanIndexExact() % 2 == 0) /* 是否 阳 */ == this.gender /* 是否 男 */;
    }

    initCandidate(tg, dz) {
        this.customCandidates = true;
        let baziMetas = this.baziCandidates_, sizhuMetas = this.sizhuCandidates_;
        if (baziMetas == null || sizhuMetas == null) {
            this.baziCandidates_ = [new BaziMeta(0, 0, tg), new BaziMeta(1, 0, dz)];
            this.sizhuCandidates_ = [new BaziMeta(0, 0, tg + dz)];
            return;
        }
        baziMetas[0].value = tg;
        baziMetas[1].value = dz;
        sizhuMetas[0].value = tg + dz;
    }

    disableCustomCandidate() {
        this.customCandidates = false;
    }

    baziCandidates() {
        return this.customCandidates && this.baziCandidates_ != null ? this.baziCandidates_ : this.baziMetas;
    }

    sizhuCandidates() {
        return this.customCandidates && this.sizhuCandidates_ != null ? this.sizhuCandidates_ : this.sizhuMetas;
    }

    /**
     *
     * @param {Lunar} b
     * @returns
     */
    calcBazi(b) {
        return [
            b.getYearGanExact(), b.getYearZhiExact(), // 年柱
            b.getMonthGanExact(), b.getMonthZhiExact(), // 月柱
            b.getDayGanExact(), b.getDayZhiExact(), // 日柱
            b.getTimeGan(), b.getTimeZhi() // 时柱
        ];
    }

    baseInfo() {
        const me = this, b = me.baseLunar;
        const node = {
            "姓名": me.name,
            "性别": me.gender ? "男" : "女",
            "生肖": b.getYearShengXiaoExact(),
            "八字": me.bazi,
            "阳历": formatSolar(me.solar),
            "农历": formatCnLunar(b),
            "真太阳时": formatSolar(me.baseSolar),
            "人元司令": me.calcRenyuan() + "用事",
        };
        me.addJieQi(node);

        let ty = me.taiyuan();
        node["胎元"] = withNayin(ty[0] + ty[1]);

        let mg = me.minggong();
        node["命宫"] = withNayin(mg[0] + mg[1]);

        let sg = me.shengong();
        node["身宫"] = withNayin(sg[0] + sg[1]);

        me.addTaixi(node);
        me.addKongwang(node);
        me.addMinggua(node);
        return node;
    }

    baseMingpan() {
        const sizhuNodes = [{}, {}, {}, {}]; // 四柱
        const node = {
            "年柱": sizhuNodes[0],
            "月柱": sizhuNodes[1],
            "日柱": sizhuNodes[2],
            "时柱": sizhuNodes[3]
        };

        const me = this, sizhuPairs = me.sizhu;

        const baziNameForGender = me.gender ? "乾造" : "坤造";
        for (let i = 0; i < sizhuNodes.length; i++) {
            sizhuNodes[i][baziNameForGender] = sizhuPairs[i];
            sizhuNodes[i]['纳音'] = nayinMap[sizhuPairs[i]];
        }


        // 十神（主星）
        me.addShishenForSizhu(node, sizhuNodes);

        // 藏干 + 副星
        me.addCangganAndFuxingForSizhu(node, sizhuNodes);

        // 星运 + 自坐（长生十二宫）
        me.addXingyunAndZizuoForSizhu(node, sizhuNodes);

        // 空亡（四柱）
        me.addKongwangForSizhu(node, sizhuNodes);

        // 神煞（四柱）
        me.addShenshaForNodes(node, shenshaMatchers, sizhuNodes);

        return node;
    }

    paipan() {
        const node = {};
        // 大运、流年
        this.addDayun(node);
        return node;
    }

    resolve() {
        return {
            "基本信息": this.baseInfo(),
            "基本命盘": this.baseMingpan(),
            "专业细盘": this.paipan()
        };
    }

    /**
     * 人元司令
     */
    calcRenyuan() {
        let prevJie = this.prevJie;
        let { names, days } = renyuanMap[prevJie.getName()];
        let diffMinutes = this.baseLunar.getSolar().subtractMinute(prevJie.getSolar());
        let i = 0, sum = 0;
        do {
            sum += days[i] * 60 * 24;
            if (sum > diffMinutes) {
                break;
            }
            i++;
        } while (days.length > i);
        return names[Math.min(i, names.length - 1)];
    }

    /**
     * 节气
     * @param {Object} node
     */
    addJieQi(node) {
        let prevJie = this.prevJie, nextJie = this.nextJie; // 只取节，不取气
        let prevJieSolar = prevJie.getSolar(), nextJieSolar = nextJie.getSolar();
        let solar = this.baseLunar.getSolar();
        let prevDiff = solar.subtractMinute(prevJieSolar), nextDiff = nextJieSolar.subtractMinute(solar);

        // 示例：大雪后24天12小时，小寒前4天12小时
        node["出生节气"] = prevJie.getName() + "后" + formatDiff(prevDiff) + "，" + nextJie.getName() + "前" + formatDiff(nextDiff);
        node["上一节令"], prevJie.getName() + "：" + formatYmdHm(prevJieSolar);
        node["下一节令"], nextJie.getName() + "：" + formatYmdHm(nextJieSolar);
    }

    /**
     * 胎元
     */
    taiyuan() {
        let b = this.baseLunar;
        let ygP = (b.getMonthGanIndexExact() /* 月干 */ + 1) % 10,
            yzP = (b.getMonthZhiIndexExact() /* 月支 */ + 3) % 12;
        return [tianganSeq.charAt(ygP), dizhiSeq.charAt(yzP)];
    }

    /**
     * 命宫
     */
    minggong() {
        let baseLunar = this.baseLunar;
        let yzN = baseLunar.getMonthZhiIndexExact() + 1, // 月支
            szN = baseLunar.getTimeZhiIndex() + 1; // 时支
        yzN = dizhiNumber(yzN); // 寅、卯 是 1、2，子、丑是 11、12
        szN = dizhiNumber(szN);

        // 命宫推算的月份，应以中气为准，过中气加一
        // 如果下一个节气是【节】，则表示当前已经过了【气】，即为 过中气
        if (baseLunar.getNextJieQi().isJie()) {
            yzN++;
        }

        let sum = yzN + szN; // 2 ~ 24

        let mgDizhiN = minusIfGt(26 - sum, 12); // 2 ~ 24 => 2~12 | 1~12

        let mgDizhi = dizhiByNumber(mgDizhiN); // 命宫地支

        // 求 【命宫天干】
        // 根据 年干，按照对照表进行推算
        let ngN = baseLunar.getYearGanIndexExact() + 1; // 年干：1~10

        // "甲丙戊庚壬"
        let firstGroup = [1, 3, 5, 7, 9]; // 正月的天干对照序号
        let ngFirstIndex = ngN % 5; // 戊癸、甲己、乙庚、丙辛、丁壬

        let mgTianganN = firstGroup[ngFirstIndex] + mgDizhiN - 1; // 命宫 天干数=对照表中对应的 正月天干 + 对应命宫数 - 1
        if (mgTianganN > 10) {
            mgTianganN -= 10;
        }
        let mgTiangan = tianganSeq.charAt(mgTianganN - 1);
        return [mgTiangan, mgDizhi];
    }

    /**
     * "身宫": "丁卯（炉中火）"
     */
    shengong() {
        let baseLunar = this.baseLunar;
        let yzN = dizhiNumber(baseLunar.getMonthZhiIndex() + 1); // 月支，月份数 1~12
        let sjSeq = baseLunar.getTimeZhiIndex() + 1; // 时支，1~12
        let sg = minusIfGt(yzN + sjSeq, 12); // 2 ~ 24
        // 2~12 | 1~12
        let zhi = dizhiByNumber(sg); // 身宫 地支

        let ygSeq = baseLunar.getYearGanIndex() + 1; // 年干序号：1~12
        let ganSeq = (ygSeq * 2 + sg) % 10;
        let gan = ("癸" + tianganSeq).charAt(ganSeq); // 1 表示 甲，0 表示 癸，所以要补前缀

        return [gan, zhi];
    }

    /**
     * "胎息": "丁酉（山下火）"
     */
    addTaixi(node) {
        let baseLunar = this.baseLunar;
        let rg = baseLunar.getDayGanIndexExact() + 1; // 日干
        let rz = baseLunar.getDayZhiIndexExact() + 1; // 日支

        let matchedRg = rg > 5 ? rg - 5 : rg + 5;
        let matchedRz = minusIfGt(15 - rz, 12);
        node["胎息"] = withNayin(tianganSeq.charAt(matchedRg - 1) + dizhiSeq.charAt(matchedRz - 1));
    }

    /**
     * "空亡": "戌亥 辰巳"
     */
    addKongwang(node) {
        let kw = this.baseLunar.getYearXunKongExact() + " " + this.baseLunar.getDayXunKongExact();
        node["空亡"] = kw;
    }

    /**
     * "命卦": "艮卦（西四命）"
     */
    addMinggua(node) {
        let year = this.baseLunar.getYear();
        let sumOfYear = sumDigits(year);
        let sum = sumDigits(sumOfYear);
        let val = this.maleOrFemale
            ? 11 - sum
            : minusIfGt(4 + sum, 9);

        if (val <= 0) { // TODO 如果 ≤ 0，则 +9，不过还需要确认是否要这么做，因为算法文档上没有，但实际可能会出现
            val += 9;
        }

        // 1坎、2坤、3震、4巽、6乾、7兑、8艮、9离
        // 5 为 艮（女）/坤（男）
        let table = this.gender
            ? "坎坤震巽坤乾兑艮离"
            : "坎坤震巽艮乾兑艮离";
        let gua = table.charAt(val - 1);
        let ming = [1, 3, 4, 9].includes(val) ? "东四命" : "西四命";
        node["命卦"] = gua + "卦（" + ming + "）";
    }


    /**
     * 十神
     * { "主星":"正印" }
     */
    addShishenForSizhu(node, nodes) {
        let baziChars = this.bazi;
        let rizhuTg = baziChars[4]; // 日柱天干
        for (let i = 0; i < nodes.length; i++) {
            let zhuxing = i == 2
                ? (this.gender ? "元男" : "元女")  // 日柱的天干 表示自己，主星 根据 性别 而定
                : calcShishen(rizhuTg, baziChars[i * 2])[0];
            nodes[i]["主星"] = zhuxing;
        }
    }

    /**
     * 藏干 + 副星
     * { "藏干":["己土","癸水","辛金"],"副星":["正官","劫财","正印"] }
     */
    addCangganAndFuxingForSizhu(node, nodes) {
        let baziChars = this.bazi;
        let rizhuTg = baziChars[4]; // 日柱天干
        for (let i = 0; i < nodes.length; i++) {
            let dizhi = baziChars[i * 2 + 1]; // 地支
            addCangganAndFuxing(nodes[i], rizhuTg, dizhi);
        }
    }

    addXingyunAndZizuoForSizhu(node, sizhuNodes) {
        let baziChars = this.bazi;
        let rizhuTg = baziChars[4]; // 日柱天干
        for (let i = 0; i < sizhuNodes.length; i++) {
            let dz = baziChars[i * 2 + 1]; // 每柱地支
            let dzIndex = dizhiSeq.indexOf(dz);
            addXingyunAndZizuo(sizhuNodes[i], rizhuTg, baziChars[i * 2], dzIndex);
        }
    }

    /**
     * "空亡": "戌亥"0
     *
     * 分别取自 年柱 和 日柱 的 空亡 数据（直接对照下表查询）
     */
    addKongwangForSizhu(node, sizhuNodes) {
        let baseLunar = this.baseLunar;
        sizhuNodes[0]["空亡"] = baseLunar.getYearXunKongExact();
        sizhuNodes[1]["空亡"] = baseLunar.getMonthXunKongExact();
        sizhuNodes[2]["空亡"] = baseLunar.getDayXunKongExact();
        sizhuNodes[3]["空亡"] = baseLunar.getTimeXunKong();
    }

    /**
     * {"神煞": ["日德", "天乙贵人"]}
     */
    addShenshaForNodes(node, matchers, nodes) {
        let size = nodes.length;
        let shenshaSets = new Array(size);

        for (let name in matchers) {
            window && window.debug && console.log(name);
            let m = matchers[name];
            let result = m.matches(this);

            if (result > 0) {
                for (let i = 0; i < size; i++) {
                    if ((result & (1 << i)) > 0) {
                        if (shenshaSets[i] == null) {
                            shenshaSets[i] = new Set();
                        }
                        shenshaSets[i].add(name);
                    }
                }
            }
        }
        for (let i = 0; i < size; i++) {
            nodes[i]["神煞"] = shenshaSets[i];
        }
    }

    /**
     * @param rg 日柱天干
     * @param tg 天干
     * @param dz 地支
     */
    addPaipanInfoToNode(rg, node, tg, dz) {
        let shishen = calcShishen(rg, tg);
        node["天干"] = [tg, wx(tg), shishen[0], shishen[1]];

        let cangganArray = cangganMap[dz];
        shishen = calcShishen(rg, cangganArray[0]);
        node["地支"] = [dz, wx(dz), shishen[0], shishen[1]];

        addCangganAndFuxing(node, rg, dz);

        addXingyunAndZizuo(node, rg, tg, dizhiSeq.indexOf(dz));

        let ganzhi = tg + dz;
        node["空亡"] = LunarUtil.getXunKong(ganzhi);
        node["纳音"] = nayinMap[ganzhi];

        this.shensha(tg, dz, node);

        return node;
    }


    /**
     * 大运 （ 流年 & 流月）
     */
    addDayun(node) {
        const dto = this;
        let qy = calcQiyun(dto);

        let sb = "出生后";

        let months = qy.months;
        let years = Math.floor(months / 12);
        if (months > 0) {
            sb += years + '年' + (months % 12) + '月';
        }
        sb += qy.days + '天';
        if (qy.hours > 0) { // 要不要精确到小时
            sb += qy.hours + '时';
        }
        let qiyunBegin = qy.qiyunBegin;

        node["起运"] = sb + "起运";
        node["起运时间"] = qiyunBegin.toYmdHms();

        let baseLunar = dto.baseLunar;
        let birthYear = baseLunar.getSolar().getYear();
        let qiyunAge = years + 1 /* 虚岁 */, qiyunYear = qiyunBegin.getYear();

        // 交运
        let lunarYear = LunarYear.fromYear(qiyunYear);
        let qiyunGanIndex = lunarYear.getGanIndex();
        sb = "逢" + tianganSeq.charAt(qiyunGanIndex) + '、' + tianganSeq.charAt((qiyunGanIndex + 5) % 10) + "年 ";
        let qiyunPrevJie = qiyunBegin.getLunar().getPrevJie();
        sb += qiyunPrevJie.getName() + '后' + qiyunBegin.subtract(qiyunPrevJie.getSolar()) + "天 交大运";

        node["交运"] = sb;

        let dayunItems = []; // 大运

        const incr = qy.forward ? 1 : -1;
        // 大运 年的干支，按照出生日期的 月柱 干支 正推 或 逆推
        const ganIndex = baseLunar.getMonthGanIndexExact() + incr, zhiIndex = baseLunar.getMonthZhiIndexExact() + incr;

        const times = dto.dayun120 ? 12 : 8; // 大运循环次数
        const rg = dto.bazi[4]; // 日干

        // 流年的小运干支，按照 时柱 干支 正推 或 逆推
        const lnXyGanIndex = baseLunar.getTimeGanIndex() + incr, lnXyZhiIndex = baseLunar.getTimeZhiIndex() + incr;

        const outputLiuyue = Boolean(dto.outputLiuyue);
        // 【大运】
        for (let i = -1; i < times; i++) { // 循环9次，其中有1次（第一次）是专门用于处理 小运
            let item;
            let beginYear = i == -1 ? birthYear : qiyunYear + 10 * i;
            let endYear = i == -1 ? qiyunYear : beginYear + 10; // （不包含该边界）
            if (i == -1) { // 小运
                item = {
                    "虚岁": years <= 1 ? "1岁" : "1~" + years + "岁",
                    "年份": beginYear,
                    "天干": "小",
                    "地支": "运"
                };
            } else { // 大运
                item = {
                    "虚岁": (qiyunAge + 10 * i) + "岁",
                    "年份": beginYear
                };
                // 实际上是 +1 * i 或 -1 * i，之所以 +10 和 +12 是为了避免负数
                let tg = tianganSeq.charAt((ganIndex + 10 + incr * i) % 10),
                    dz = dizhiSeq.charAt((zhiIndex + 12 + incr * i) % 12);
                this.addPaipanInfoToNode(rg, item, tg, dz);
            }

            // 【流年】
            let liunianItems = item["流年"] = [];
            do {
                let year = LunarYear.fromYear(beginYear);
                let liunian = {};
                {
                    liunian["年份"] = beginYear;
                    let tg = year.getGan(), dz = year.getZhi();
                    this.addPaipanInfoToNode(rg, liunian, tg, dz);
                    // 之所以 + 1000 和 +1200 是为了避免出现负数

                    let xiaoyun = {};
                    let xyGan = tianganSeq.charAt((lnXyGanIndex + 1000 + (beginYear - birthYear) * incr) % 10),
                        xyZhi = dizhiSeq.charAt((lnXyZhiIndex + 1200 + (beginYear - birthYear) * incr) % 12);
                    this.addPaipanInfoToNode(rg, xiaoyun, xyGan, xyZhi);
                    liunian["小运"] = xiaoyun;
                }

                // 【流月】
                if (outputLiuyue) {
                    liunian["流月"] = this.liuyue(year);
                }

                liunianItems.push(liunian);
            } while (++beginYear < endYear);

            dayunItems.push(item);
        }

        node["大运"] = dayunItems;
    }

    /**
     *
     * @param {Number | LunarYear} year 年份
     * @returns
     */
    liuyue(year) {
        if (!isNaN(year)) {
            year = LunarYear.fromYear(year);
        }
        let liuyueItems = new Array(12);
        let jieQiJulianDays = year.getJieQiJulianDays();
        let jieQiInUse = LunarUtil.JIE_QI_IN_USE;
        let jieQiMap = {};
        for (let k = 0, j = jieQiInUse.length; k < j; k++) {
            jieQiMap[jieQiInUse[k]] = Solar.fromJulianDay(jieQiJulianDays[k]);
        }

        const rg = this.bazi[4]; // 日干

        for (let k in jielings) {
            let jie = jielings[k];
            let s = jieQiMap[jie];
            let liuyue = {
                "节令": jie,
                "日期": s.getMonth() + "/" + s.getDay()
            };
            let lunar = s.getLunar();
            let tg = lunar.getMonthGanExact(), dz = lunar.getMonthZhiExact();
            this.addPaipanInfoToNode(rg, liuyue, tg, dz);
            liuyueItems[k] = liuyue;
        }
        return liuyueItems;
    }

    /**
     * 神煞
     */
    shensha(tg, dz, node) {
        node = node || {};
        this.initCandidate(tg, dz); // 先初始化
        this.addShenshaForNodes(node, matchAnyShenshaMatchers, [node]);
        this.disableCustomCandidate(); // 用完会再恢复默认（这样设计是为了复用对象）
        return node;
    }

    /**
     * 胎（元）、命（宫）、身（宫）
     */
    taiMingShen() {
        const me = this, rg = me.bazi[4];
        const ty = me.taiyuan(), mg = me.minggong(), sg = me.shengong();

        return {
            "胎元": me.addPaipanInfoToNode(rg, {}, ty[0], ty[1]),
            "命宫": me.addPaipanInfoToNode(rg, {}, mg[0], mg[1]),
            "身宫": me.addPaipanInfoToNode(rg, {}, sg[0], sg[1])
        };
    }

}

class RizhuMatcher {

    constructor(...args) {
        this.values = args;
    }

    matches(t) {
        return this.values.includes(t.sizhu[2]) ? rizhuResult : 0;
    }

}

/** 单日柱（带季节） */
class RizhuSeasonMatcher {


    constructor(ganzhiMap) {
        this.ganzhiWithSeason = ganzhiMap;
    }


    matches(t) {
        let season = this.ganzhiWithSeason[t.sizhu[2]];
        if (season != null) {
            let dizhiIndex = dizhiNumber(t.baseLunar.getYearZhiIndexExact() /* 年支 */ + 1) - 1; // 0~11
            let seasonIndex = "春夏秋冬".indexOf(season); // 0~3
            if (dizhiIndex / 3 == seasonIndex) {
                return rizhuResult;
            }
        }
        return 0;
    }

}

/** 单日柱 或 单时柱 */
class RizhuOrShizhuMatcher {

    constructor(...args) {
        this.values = args;
    }

    matches(t) {
        let rz = this.values.includes(t.sizhu[2]),
            sz = this.values.includes(t.sizhu[3]);
        if (rz && sz) {
            return (1 << 2) | (1 << 3); // 12
        } else if (rz) {
            return rizhuResult;
        } else if (sz) {
            return 1 << 3;
        }
        return 0;
    }

}


/** 日柱 + 时柱 同见 */
class RizhuAndShizhuMatcher {

    constructor(...args) {
        this.values = args;
    }


    matches(t) {
        return this.values.includes(t.sizhu[2]) && this.values.includes(t.sizhu[3]) ? rizhuResult /* TODO 双柱同见，要显示在哪一个柱上 ？ */ : 0;
    }

}


class BaseMatcher {

    constructor(matchAny, baseProvider, main, candidatesProvider, mapper) {
        this.matchAny_ = matchAny;
        this.baseProvider = baseProvider;
        this.main = main;
        this.candidatesProvider = candidatesProvider;
        this.mapper = mapper;
    }

    matchAny() {
        return this.matchAny_;
    }

    matches(dto) {
        let result = 0;
        let metas = this.baseProvider.call(dto, dto);
        let sizhu = metas[0].value.length == 2;
        let useCandidates = dto.customCandidates; // 如果是查候选，则无需跳过同位匹配
        for (let p in this.main) {
            let i = this.main[p];
            let left = metas[i];
            let o = this.mapper.call(left, left);
            if (o != null) {
                let isStr = typeof o === 'string';
                let anyChars = isStr ? o : null, anyGroups = !isStr ? o : null;
                let baziMetas = this.candidatesProvider.call(dto, dto);
                for (let k in baziMetas) {
                    let c = baziMetas[k];
                    // 如果是八字同位匹配则跳过，如果是基于四柱的或者候选的，则不能跳过
                    if ((useCandidates || sizhu || left.pos != c.pos) && (anyChars == null ? anyGroups.includes(c.value) : anyChars.includes(c.value))) {
                        result |= 1 << c.zhuPos;
                    }
                }
            }
        }

        return result;
    }
}

class UnionAllMatcher {

    constructor(...args) {
        this.union = args;
    }

    matches(t) {
        let result = 0;
        for (let i in this.union) {
            result |= this.union[i].matches(t);
        }
        return result;
    }

    matchAny() {
        for (let i in this.union) {
            if (this.union[i].matchAny()) {
                return true;
            }
        }
        return false;
    }

}

class SimpleMatcher {

    constructor(matchAny, matcher) {
        this.matchAny_ = matchAny;
        this.matcher = matcher;
    }

    /** 是否是匹配所有干（之一）、或所有支（之一）、或所有干支（之一）、所有柱（之一） */
    matchAny() {
        return this.matchAny_;
    }

    matches(t) {
        return this.matcher.call(t, t);
    }

}

function filterHalfMetas(metas, start) {
    let length = metas.length;
    let result = new Array(length >> 1);
    for (let i = start; i < length; i += 2) {
        result[i >> 1] = metas[i];
    }
    return result;
}

function anyGanStream(t) {
    return filterHalfMetas(t.baziCandidates(), 0);
}

function anyZhiStream(t) {
    return filterHalfMetas(t.baziCandidates(), 1);
}

function anyCharStream(t) {
    return t.baziCandidates();
}

function anyZhuStream(t) {
    return t.sizhuCandidates();
}

function mapBy4DzGroup() {
    let expects = arguments;
    return m => {
        switch (m.value) {
            case "寅": case "午": case "戌": return expects[0];
            case "申": case "子": case "辰": return expects[1];
            case "亥": case "卯": case "未": return expects[2];
            case "巳": case "酉": case "丑": return expects[3];
            default: throw new Error();
        };
    }
}

function mapBy12Dz() {
    let expects = arguments;
    return m => expects[dizhiSeq.indexOf(m.value)];
}

function mapBy10Tg() {
    let expects = arguments;
    return m => expects[tianganSeq.indexOf(m.value)];
}

function mapBy5Nayin() {
    let expects = arguments;
    return m => expects["金木水火土".indexOf(nayinWuxing(m.value))];
}

function baseBazi(t) {
    return t.baziMetas;
}

function baseSizhu(t) {
    return t.sizhuMetas;
}

// 月支见干
const yzGroups = [3]; // 月支
const nzRzGroups = [1, 5]; // 年支、日支
const nzGroups = [1]; // 年支
const rzGroups = [5]; // 日支
const nianNayin = [0]; // 年柱纳音
const ngRgGroups = [0, 4]; // 年干、日干
const rizhuResult = 1 << 2; // 放在 日柱
const rgGroups = [4]; // 日干
const ngGroups = [0]; // 年干

const rzSzGroups = t => [t.baziMetas[5], t.baziMetas[7]]; // 日支、时支

// 阳男阴女
const yangNanYinNv = new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("未", "申", "酉", "戌", "亥", "子", "丑", "寅", "卯", "辰", "巳", "午"));
// 阴男阳女
const yinNanYangNv = new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑", "寅", "卯", "辰"));
const yunchenMatcher = new SimpleMatcher(true, t => {
    let matcher = t.yangNanYinNv() /* 阳男 或 阴女 */ ? yangNanYinNv : yinNanYangNv;
    return matcher.matches(t);
});

const gongguiMap = {
    "甲寅": "甲子",
    "甲申": "甲戌",
    "乙未": "乙酉",
    "戊申": "戊午",
    "辛丑": "辛卯",
    "壬子": "壬寅"
};

const gongluMap = {
    "癸亥": "癸丑",
    "癸丑": "癸亥",
    "丁巳": "丁未",
    "己未": "己巳",
    "戊辰": "戊午",
};

const shenshaMatchers = {
    // 年日干见支
    "天乙贵人": new BaseMatcher(true, baseBazi, ngRgGroups, anyZhiStream, mapBy10Tg("丑未", "子申", "亥酉", "亥酉", "丑未", "子申", "丑未", "寅午", "卯巳", "卯巳")),

    // 德秀贵人 实际分为 德 和 秀，按产品要求，只要满足其一，即为 德秀贵人。
    // 【德】	丙丁	壬癸戊己	甲乙	庚辛	月支见干
    // 【秀】	戊癸	甲己丙辛	丁壬	乙庚	月支见干
    "德秀贵人": new BaseMatcher(true, baseBazi, yzGroups, anyGanStream, mapBy4DzGroup("丙丁戊癸", "甲丙戊己辛壬癸", "甲乙丁壬", "乙庚辛")),

    // 月支见干
    "月德贵人": new BaseMatcher(true, baseBazi, yzGroups, anyGanStream, mapBy4DzGroup("丙", "壬", "甲", "庚")),

    "文昌贵人": new BaseMatcher(true, baseBazi, ngRgGroups, anyZhiStream, mapBy10Tg("巳", "午", "申", "酉", "申", "酉", "亥", "子", "寅", "卯")),
    "国印贵人": new BaseMatcher(true, baseBazi, ngRgGroups, anyZhiStream, mapBy10Tg("戌", "亥", "丑", "寅", "丑", "寅", "辰", "巳", "未", "申")),
    "太极贵人": new BaseMatcher(true, baseBazi, ngRgGroups, anyZhiStream, mapBy10Tg("子午", "子午", "酉卯", "酉卯", "辰戌丑未", "辰戌丑未", "寅亥", "寅亥", "巳申", "巳申")),

    // 福星贵人：年干/日干 查 支（TODO 问真 上是根据 年干/月干 查支，问真 应该有误）
    "福星贵人": new BaseMatcher(true, baseBazi, ngRgGroups, anyZhiStream, mapBy10Tg("寅子", "卯丑", "寅子", "亥", "申", "未", "午", "巳", "辰", "卯丑")),

    "三奇贵人": new SimpleMatcher(false, t => {
        let bazi = t.bazi;
        let tiangan = bazi[0] + bazi[2] + bazi[4] + bazi[6];
        if (tiangan.includes("甲戊庚") || tiangan.includes("乙丙丁") || tiangan.includes("壬癸辛")) {
            return rizhuResult; // TODO 三奇贵人不确定放在哪个柱上，先放在表示自己的日柱上
        }
        return 0;
    }),

    // 年干见时支
    "天官贵人": new BaseMatcher(true, baseBazi, ngGroups, t => [t.baziMetas[7]] /* 时支 */, mapBy10Tg("未", "辰", "巳", "酉", "戌", "卯", "亥", "申", "寅", "午")),

    // 日干见柱
    "天福贵人": new BaseMatcher(true, baseBazi, rgGroups, anyZhuStream, mapBy10Tg("辛酉", "庚申", "癸亥", "壬子", "乙卯", "甲寅", "丁巳", "丙午",
        ["己丑", "己未"] /* 任选其一 */, ["戊辰", "戊戌"] /* 任选其一 */)),

    /*
    【年干、日干查支】
    甲丙爱行双女游，乙丁狮子己金牛；
    戊坐未羊庚鱼腹，二千石禄坐皇州；
    癸用天蝎壬人马，辛到宝瓶禄自由；
    寅是天厨注天禄，令人福慧两优游。
    */
    "天厨贵人": new BaseMatcher(true, baseBazi, ngRgGroups, anyZhiStream, mapBy10Tg("巳", "午", "巳", "午", "申", "酉", "亥", "子", "寅", "卯")),


    // 月支见干支
    "天德贵人": new BaseMatcher(true, baseBazi, yzGroups, anyCharStream, mapBy12Dz("巳", "庚", "丁", "申", "壬", "辛", "亥", "甲", "癸", "寅", "丙", "乙")),
    "天德（合）": new BaseMatcher(true, baseBazi, yzGroups, anyCharStream, mapBy12Dz("申", "乙", "壬", "巳", "丁", "丙", "寅", "己", "戊", "亥", "辛", "庚")),

    // 月支见支
    "天医": new BaseMatcher(true, baseBazi, yzGroups, anyZhiStream, mapBy12Dz("亥", "子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌")),

    // 日柱见干
    "日德": new RizhuMatcher("甲寅", "丙辰", "戊辰", "庚辰", "壬戌"),
    "日贵": new RizhuMatcher("丁酉", "丁亥", "癸巳", "癸卯"),

    "月德（合）": new BaseMatcher(true, baseBazi, yzGroups, anyGanStream, mapBy4DzGroup("辛", "丁", "己", "乙")),

    "拱贵": new SimpleMatcher(false, t => {
        let sz = gongguiMap[t.sizhu[2]];
        return t.sizhu[3] == sz ? rizhuResult : 0;
    }),

    "拱禄": new SimpleMatcher(false, t => {
        let sz = gongluMap[t.sizhu[2]];
        return t.sizhu[3] == sz ? rizhuResult : 0;
    }),

    "十灵日": new RizhuMatcher("甲辰", "乙亥", "丙辰", "丁酉", "戊午", "庚戌", "庚寅", "辛亥", "壬寅", "癸未"),
    "六秀日": new RizhuMatcher("丙午", "丁未", "戊子", "戊午", "己丑", "己未"),

    "学堂": new BaseMatcher(true, baseSizhu, nianNayin /* 年柱纳音 */, anyZhiStream, mapBy5Nayin("巳", "亥", "申", "寅", "申")),

    "词馆": new UnionAllMatcher(
        // 日干见柱（也有说 年干见柱 的）
        new BaseMatcher(true, baseBazi, rgGroups, anyZhuStream, mapBy10Tg("庚寅", "辛卯", "乙巳", "戊午", "丁巳", "庚午", "壬申", "癸酉", "癸亥", "壬戌")),
        // 年柱纳音查余三支：申、寅、亥、巳、亥
        new BaseMatcher(true, baseSizhu, nianNayin /* 年柱纳音 */, anyZhiStream, mapBy5Nayin("申", "寅", "亥", "巳", "亥"))
    ),

    // 时柱纳音见支
    "帝座": new BaseMatcher(true, baseSizhu, [3] /* 时柱纳音 */, anyZhiStream, mapBy5Nayin("酉", "卯", "子", "午", "午")),

    // 见 日柱 或 时柱
    "金神": new RizhuOrShizhuMatcher("乙丑", "己巳", "癸酉"),

    // 日柱见干（带季节）
    "天赦": new RizhuSeasonMatcher({
        "戊寅": "春",
        "甲午": "夏",
        "戊申": "秋",
        "甲子": "冬"
    }),

    // 年日支见支
    "华盖": new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy4DzGroup("戌", "辰", "未", "丑")),
    "将星": new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy4DzGroup("午", "子", "卯", "酉")),

    "桃花": new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy4DzGroup("卯", "酉", "子", "午")),
    "天喜": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("酉", "申", "未", "午", "巳", "辰", "卯", "寅", "丑", "子", "亥", "戌")),
    "红鸾": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("卯", "寅", "丑", "子", "亥", "戌", "酉", "申", "未", "午", "巳", "辰")),
    // 日干见支
    "流霞": new BaseMatcher(true, baseBazi, rgGroups, anyZhiStream, mapBy10Tg("酉", "戌", "未", "申", "巳", "午", "辰", "卯", "亥", "寅")),

    // 【金舆】甲龙乙蛇丙戊羊，丁己猴歌庚犬方，辛猪壬牛癸逢虎，凡人遇此福气昌。（ 问真 是以 年干/日干 见支 ）
    "驿马": new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy4DzGroup("申", "寅", "巳", "亥")),
    "金舆": new BaseMatcher(true, baseBazi, rgGroups, anyZhiStream, mapBy10Tg("辰", "巳", "未", "申", "未", "申", "戌", "亥", "丑", "寅")),
    "禄神": new BaseMatcher(true, baseBazi, rgGroups, anyZhiStream, mapBy10Tg("寅", "卯", "巳", "午", "未", "申", "申", "酉", "亥", "子")),
    "垣城": new BaseMatcher(true, baseBazi, rgGroups, anyZhiStream, mapBy10Tg("亥", "午", "寅", "酉", "寅", "酉", "巳", "子", "申", "卯")),

    "元辰": yunchenMatcher,

    "魁罡": new RizhuMatcher("庚辰", "壬辰", "戊戌", "庚戌"),

    "羊刃": new BaseMatcher(true, baseBazi, rgGroups, anyZhiStream, mapBy10Tg("卯", "寅", "午", "巳", "午", "巳", "酉", "申", "子", "亥")),

    "飞刃": new BaseMatcher(true, baseBazi, rgGroups, anyZhiStream, mapBy10Tg("酉", "申", "子", "亥", "子", "亥", "卯", "寅", "午", "巳")),

    // 月支见干支
    "血刃": new BaseMatcher(true, baseBazi, yzGroups, anyZhiStream, mapBy12Dz("午", "子", "丑", "未", "寅", "申", "卯", "酉", "辰", "戌", "巳", "亥")),

    "亡神": new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy4DzGroup("巳", "亥", "寅", "申")),

    "孤辰": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("寅", "寅", "巳", "巳", "巳", "申", "申", "申", "亥", "亥", "亥", "寅")),
    "寡宿": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("戌", "戌", "丑", "丑", "丑", "辰", "辰", "辰", "未", "未", "未", "戌")),

    "披麻": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("酉", "戌", "亥", "子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申")),

    // 年支见支
    "丧门": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑")),
    "吊客": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("戌", "亥", "子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉")),

    // 纳音火命人戌亥日为天罗
    "天罗": new UnionAllMatcher(
        new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy12Dz(null, null, null, null, null, null, null, null, null, null, "亥", "戌")),
        new BaseMatcher(true, baseSizhu, nianNayin /* 年柱纳音 */, t => [t.baziMetas[5]], mapBy5Nayin(null, null, null, "戌亥", null))
    ),
    // 年支日支见支
    "地网": new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy12Dz(null, null, null, null, "巳", "辰", null, null, null, null, null, null)),

    // 日支见支
    "六厄": new BaseMatcher(true, baseBazi, rzGroups, anyZhiStream, mapBy4DzGroup("酉", "卯", "午", "子")),

    "四废日": new RizhuSeasonMatcher({
        "庚申": "春",
        "壬子": "夏",
        "甲寅": "秋",
        "丙午": "冬",
        "辛酉": "春",
        "癸亥": "夏",
        "乙卯": "秋",
        "丁巳": "冬"
    }),

    "阴差阳错": new RizhuMatcher("丙子", "丁丑", "戊寅", "辛卯", "壬辰", "癸巳", "丙午", "丁未", "戊申", "辛酉", "壬戌", "癸亥"),

    "阴阳煞": new RizhuMatcher("丙子", "戊午"),

    // 日柱 + 时柱 同见
    "孤鸾煞": new RizhuAndShizhuMatcher("甲寅", "乙巳", "丙午", "丁巳", "戊午", "戊申", "辛亥", "壬子"),

    /*
    【月支见日支时支】
    春秋寅子贵，冬夏卯未辰；
    金木马卯合，水火鸡犬多；
    土命逢辰巳，童子定不错。
    */
    "童子煞": new UnionAllMatcher(
        new BaseMatcher(true, baseBazi, yzGroups, rzSzGroups, mapBy12Dz("卯未辰", "卯未辰", "寅子", "寅子", "寅子", "卯未辰", "卯未辰", "卯未辰", "寅子", "寅子", "寅子", "卯未辰")),
        // 【童子煞】特殊算法：年柱纳音为金木，日支时支见午或卯。年柱纳音为水火，日支或时支见酉或戌的。年柱纳音土，日支或时支见辰巳
        new BaseMatcher(true, baseSizhu, nianNayin /* 年柱纳音 */, rzSzGroups, mapBy5Nayin("午卯", "午卯", "酉戌", "酉戌", "辰巳"))
    ),

    // 古诀有云：“癸临申上丁见未，甲乙午申庚见戌，戊己怕辰壬怕子，六丙逢寅辛遇鸡”。
    // 意即 甲见午、乙见申、丙见寅、丁见未、戊见辰、己见辰、庚见戌、辛见酉、壬见子、癸见申。
    // 日干见支 （也有说 年干见支 的）
    "红艳煞": new BaseMatcher(true, baseBazi, rgGroups, anyZhiStream, mapBy10Tg("午", "申", "寅", "未", "辰", "辰", "戌", "酉", "子", "申")),

    // 八专煞 又称 淫欲煞
    "八专煞": new RizhuOrShizhuMatcher("甲寅", "乙卯", "丁未", "戊戌", "己未", "庚申", "辛酉", "癸丑"),

    "九丑": new RizhuMatcher("壬子", "戊子", "乙酉", "己酉", "辛酉", "壬午", "戊午", "乙卯", "己卯", "辛卯"),
    "十恶大败": new RizhuMatcher("甲辰", "乙巳", "丙申", "丁亥", "庚辰", "戊戌", "癸亥", "辛巳", "己丑"),

    // 年支查余三支（和产品"年日支查支"的需求描述有差异，以 问真 的查法为准）
    "灾煞": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy4DzGroup("子", "午", "酉", "卯")),

    "劫煞": new BaseMatcher(true, baseBazi, nzRzGroups, anyZhiStream, mapBy4DzGroup("亥", "巳", "申", "寅")),

    "勾绞煞": new BaseMatcher(true, baseBazi, nzGroups, anyZhiStream, mapBy12Dz("卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑", "寅")),

    "天地转煞": new RizhuSeasonMatcher({
        "乙卯": "春",
        "丙午": "夏",
        "辛酉": "秋",
        "丙子": "冬",
        "辛卯": "春",
        "戊午": "夏",
        "癸酉": "秋",
        "壬子": "冬"
    }),

    "墓煞": new BaseMatcher(true, baseBazi, rgGroups, anyZhuStream, mapBy10Tg(
        ["庚戌", "庚辰"], // 任选其一，下同
        ["辛丑", "辛未"],
        ["壬辰", "壬戌"],
        ["癸丑", "癸未"],
        ["甲辰", "甲戌"],
        ["乙丑", "乙未"],
        ["丙辰", "丙戌"],
        ["丁丑", "丁未"],
        ["戊辰", "戊戌"],
        ["己丑", "己未"]
    )),

    // 用年柱查余三支（月日时） 有空亡的两个地支，就在对应地支标空亡
    // 用日柱查余三支（月日时） 有空亡的两个地支，就在对应地支标空亡
    "空亡": new SimpleMatcher(true, t => {
        let ykw = t.baseLunar.getYearXunKongExact(), // 年 空亡（地支）
            rkw = t.baseLunar.getDayXunKongExact(); // 日空亡（地支）

        let result = 0;
        let baziMetas = t.baziCandidates();
        let size = t.sizhuCandidates().length;
        let useCandidates = t.customCandidates;
        for (let i = 0; i < size; i++) {
            let dzIdx = i * 2 + 1;
            let dz = baziMetas[dzIdx].value;
            if ((useCandidates || i != 0) /* 年 空亡 */ && ykw.includes(dz) || (useCandidates || i != 2) /* 日 空亡 */ && rkw.includes(dz)) {
                result |= 1 << i;
            }
        }
        return result;
    }),

};

const matchAnyShenshaMatchers = {};
for (let i in shenshaMatchers) {
    let m = shenshaMatchers[i];
    if (m.matchAny_) {
        matchAnyShenshaMatchers[i] = m;
    }
}

function matches(baziChars, group, charToMatch, excludeIndex, start, step) {
    const index = group.indexOf(charToMatch);
    if (index != -1) {
        let hitBits = 1 << (excludeIndex / step);
        for (let i = 0; i < group.length; i++) { // 遍历 group 中的其它 chars
            if (i == index) {
                continue;
            }
            let notFound = true;
            for (let j = start; j < baziChars.length; j += step) {
                let bitPos = j / step;
                if ((hitBits & (1 << bitPos)) > 0) {
                    continue;
                }
                if (baziChars[j] == group[i]) {
                    hitBits |= 1 << bitPos;
                    notFound = false;
                    break;
                }
            }
            if (notFound) {
                return false;
            }
        }
        return true;
    }
    return false;
}

class RelationGroup {

    constructor(startPos, relation, charIndexes, ...groups) {
        this.startPos = startPos;
        this.relation = relation;
        this.groups = groups;
        this.groupChars = groups.map(g => charIndexes.map(i => g[i]));
    }


    findResults(mergedChars, results, max) {
        const { groups, groupChars, startPos } = this;
        max = max == null ? 100 : max;
        for (let i = startPos; i < mergedChars.length; i++) {
            const ch = mergedChars[i];
            for (let j in groupChars) {
                if (!results.includes(groups[j]) && matches(mergedChars, groupChars[j], ch, i, startPos, 2)) {
                    results.push(groups[j]);
                    if (results.length >= max) {
                        return true; // 已达到 max，不能再继续了
                    }
                }
            }
        }
        return false;
    }

}

const top2 = [0, 1], top3 = [0, 1, 2];
const relations = [
    // 【天干】
    // 五合
    new RelationGroup(0, "合", top2, "甲己合土", "乙庚合金", "丙辛合水", "丁壬合木", "戊癸合火"),
    // 同性相克
    new RelationGroup(0, "克", top2, "己癸相克", "癸丁相克", "丁辛相克", "辛乙相克", "乙己相克", "戊壬相克", "壬丙相克", "丙庚相克", "庚甲相克", "甲戊相克"),

    // 【地支】
    // 六合
    new RelationGroup(1, "合", top2, "子丑合土", "卯戌合火", "寅亥合木", "辰酉合金", "巳申合水", "午未合火"),
    // 六冲
    new RelationGroup(1, "冲", top2, "子午相冲", "丑未相冲", "寅申相冲", "卯酉相冲", "辰戌相冲", "巳亥相冲"),
    // 六破
    new RelationGroup(1, "破", top2, "巳申相破", "卯午相破", "丑辰相破", "未戌相破", "寅亥相破", "子酉相破"),
    // 六穿害
    new RelationGroup(1, "害", top2, "子未相害", "丑午相害", "寅巳相害", "卯辰相害", "申亥相害", "酉戌相害"),
    // 恃势之刑	丑刑戌	戌刑未	未刑丑
    // 无恩之刑	寅刑巳	巳刑申	申刑寅
    // 无礼之刑	子刑卯	卯刑子
    //  自刑	辰辰自刑	午午自刑	酉酉自刑	亥亥自刑
    new RelationGroup(1, "刑", top2,
        "丑戌相刑", "戌未相刑", "未丑相刑", // 恃势之刑
        "寅巳相刑", "巳申相刑", "申寅相刑", // 无恩之刑
        "子卯相刑", // "卯子相刑", // 无礼之刑
        "辰辰相刑", "午午相刑", "酉酉相刑", "亥亥相刑" // 自刑
    ),
    // 三合局
    new RelationGroup(1, "三合", top3, "寅午戌合火局", "亥卯未合木局", "申子辰合水局", "巳酉丑合金局"),
    // 三会局
    new RelationGroup(1, "三会", top3, "亥子丑会水局", "寅卯辰会木局", "巳午未会火局", "申酉戌会金局"),
    // 半合
    new RelationGroup(1, "半合", top2, "寅午半合火", "亥卯半合木", "申子半合水", "巳酉半合金", "午戌半合火", "卯未半合木", "子辰半合水", "酉丑半合金"),
    // 拱合
    new RelationGroup(1, "拱合", top2, "寅戌拱合", "亥未拱合", "申辰拱合", "巳丑拱合")
];

function calcRelations(bazi, chars, max, filter) {
    max = max == null ? 100 : max;
    const groups = filter ? relations.filter(filter) : relations, results = [], allChars = chars.concat(bazi);
    for (let i in groups) {
        if (groups[i].findResults(allChars, results, max)) {
            break;
        }
    }
    return results;
}

export { Bazi, Solar, wx, calcRelations };