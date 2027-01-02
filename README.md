---
title: GB 50009 Pole Wind Calculator v1.1.22
emoji: 🌬️
colorFrom: blue
colorTo: green
sdk: static
app_file: index.html
pinned: false
license: mit
short_description: Langlide China OEM Factory · GB/CJJ/JTG · LLD-* Spec Archive
---

# GB 50009 杆件抗风初算器 / GB 50009 Pole Wind Calculator v1.1.22

> Jiangsu Langlide China OEM Factory · GB/CJJ/JTG · LLD-* CAD/IES Spec Archive

**Version: v1.1.22** · Data: langlide.com catalog generation 130 · Tests: ```node tests/golden.test.js```

**中文**：面向设计院与审图的 GB 50009《建筑结构荷载规范》/ GB 50017《钢结构设计标准》杆件抗风初算工具。覆盖沿海高风速、多车道悬臂杆、15 m 通信单管杆与高杆灯，针对 langlide.com 公布的 145 个钢制 LLD-* 型号，计算风荷载、根部截面应力、所需壁厚与地脚螺栓拉力，并直链各型号免费 DXF、1:1 锚栓模板与荷载计算书（load-calc.xlsx）。

**English**: A static (HTML/JS) preliminary wind-load calculator per GB 50009 / GB 50017 for 145 real steel LLD-* poles published by the factory: base shear/moment, base-section stress, required wall thickness and anchor-bolt tension, with deep links to each model's free DXF, 1:1 anchor-bolt template and load-calc sheet.

## 计算方法 Method

- w0 = v0²/1600（GB 50009-2012 附录 E）；wk = βz·μs·μz·w0；μz = K·(max(z, zmin)/10)^α，**K、α、zmin 为用户输入**（地貌预设仅为可编辑默认值，请对照 GB 50009-2012 §8.2.1）；
- 杆身分 20 段积分（锥形圆管），挂载按 langlide.com 公布的 wind_area 作用于杆顶；Md = γ0·γw·Mk；
- 根部截面 W = π(D⁴−d⁴)/(32D)，钢材设计强度 f 与螺栓抗拉强度 ft **为用户输入**（默认值为可编辑占位，请对照 GB 50017-2017）；
- 最不利螺栓拉力 T = 4Md/(n·Dbc)，抗拉承载力 = ft·(Ae/A)·πd²/4；缺少输入时结果显示 n/a，不会静默通过；地基按 GB 50007 另行验算。
- 设计风速 v0 默认取 langlide.com 该型号公布的设计风速，**不是任何地区基本风压**。

## 场景映射 Scenario mapping (generation 130)

- **沿海高风速 coastal_high_wind (catalog 设计风速 ≥35 m/s)**：LLD-HM25, LLD-TC18, LLD-PW12, LLD-SL22, LLD-SL24, LLD-SL25, LLD-SL26, LLD-SL29, LLD-SL31, LLD-SL32, LLD-SL33, LLD-SL34, LLD-SL36, LLD-SL37, LLD-HM22, LLD-HM24, LLD-HM27, LLD-HM28, LLD-HM29, LLD-HM30, LLD-HM31, LLD-HM32, LLD-HM34, LLD-HM35, LLD-HM36, LLD-HM37, LLD-HM38, LLD-SS27, LLD-SS28, LLD-SS29, LLD-SS30, LLD-SS33, LLD-SS34, LLD-SS35, LLD-SS36, LLD-SS37, LLD-IS32, LLD-GL28, LLD-TC21, LLD-TC22, LLD-TC23, LLD-TC24, LLD-TC25, LLD-TC26, LLD-TC27, LLD-TC28, LLD-TC29, LLD-TC30, LLD-TC31, LLD-TC32, LLD-TC33, LLD-TC34, LLD-TC35, LLD-TC36, LLD-PW21, LLD-PW22, LLD-PW23, LLD-PW24, LLD-PW25, LLD-PW26, LLD-PW27, LLD-PW28, LLD-PW29, LLD-PW30, LLD-PW31, LLD-PW32, LLD-PW33, LLD-PW34, LLD-MP25, LLD-MP26, LLD-MP29, LLD-ST22, LLD-ST24, LLD-ST26, LLD-ST27, LLD-ST28, LLD-GP21, LLD-GP24, LLD-GP25, LLD-GP27, LLD-EP26, LLD-EP28, LLD-EP29, LLD-EP32, LLD-EP33, LLD-AC23
- **多车道悬臂 multi_lane_cantilever (arm ≥4 m)**：LLD-GP07, LLD-EP96, LLD-MP26, LLD-ST22, LLD-ST24, LLD-ST26, LLD-ST27, LLD-ST28, LLD-GP22, LLD-GP24, LLD-GP25, LLD-GP26, LLD-GP27, LLD-SG24, LLD-EP25, LLD-EP26, LLD-EP27, LLD-EP28, LLD-EP29, LLD-EP31, LLD-EP32, LLD-EP33
- **15 m 通信单管杆 telecom_15m**：LLD-TC21, LLD-TC22
- **高杆灯 high_mast**：LLD-HM25, LLD-HM22, LLD-HM24, LLD-HM26, LLD-HM27, LLD-HM28, LLD-HM29, LLD-HM30, LLD-HM31, LLD-HM32, LLD-HM33, LLD-HM34, LLD-HM35, LLD-HM36, LLD-HM37, LLD-HM38

## 型号清单 Models

| 型号 Model | 名称 Name | H m | 悬臂 m | 壁厚 mm | 风速 m/s | 法兰 mm | 螺栓数 | 螺栓 M | 产品页 Page |
|---|---|---|---|---|---|---|---|---|---|
| LLD-SL08 | AI 智慧路灯 / Smart street light | 8 | 1.5 | 4 | 30 | 360 | 4 | 24 | [中文](https://langlide.com/products/ai-smart-street-lights) · [EN](https://langlide.com/en/products/ai-smart-street-lights) |
| LLD-HM25 | 高杆灯 / High mast lighting | 25 | — | 10 | 35 | 880 | 12 | 30 | [中文](https://langlide.com/products/high-mast-lights) · [EN](https://langlide.com/en/products/high-mast-lights) |
| LLD-SP08 | 分体式 AI 太阳能路灯 / Split solar street light | 8 | 1.5 | 4 | 30 | 320 | 4 | 20 | [中文](https://langlide.com/products/split-ai-solar-street-lights) · [EN](https://langlide.com/en/products/split-ai-solar-street-lights) |
| LLD-IN06 | 一体化 AI 太阳能路灯 / All-in-one solar street light | 6 | 0.8 | 3.5 | 28 | 280 | 4 | 18 | [中文](https://langlide.com/products/all-in-one-ai-solar-street-lights) · [EN](https://langlide.com/en/products/all-in-one-ai-solar-street-lights) |
| LLD-CY04 | 庭院灯 / Courtyard light | 4 | — | 3.5 | 28 | 230 | 4 | 16 | [中文](https://langlide.com/products/courtyard-lights) · [EN](https://langlide.com/en/products/courtyard-lights) |
| LLD-TC18 | 通信塔杆 / Telecom pole | 18 | — | 8 | 60 | 750 | 12 | 27 | [中文](https://langlide.com/products/telecom-towers-poles) · [EN](https://langlide.com/en/products/telecom-towers-poles) |
| LLD-PW12 | 电力塔杆 / Power pole | 12 | — | 7 | 60 | 550 | 8 | 24 | [中文](https://langlide.com/products/power-towers-poles) · [EN](https://langlide.com/en/products/power-towers-poles) |
| LLD-SV06 | 监控杆 / Surveillance pole | 6 | 2 | 4.5 | 30 | 300 | 4 | 20 | [中文](https://langlide.com/products/surveillance-poles) · [EN](https://langlide.com/en/products/surveillance-poles) |
| LLD-ST06 | 交通标志杆 / Sign support pole | 6 | 3 | 6 | 30 | 390 | 4 | 24 | [中文](https://langlide.com/products/traffic-sign-poles) · [EN](https://langlide.com/en/products/traffic-sign-poles) |
| LLD-GP07 | 交通信号杆 / Signal support pole | 7 | 5 | 6 | 30 | 450 | 4 | 27 | [中文](https://langlide.com/products/traffic-signal-poles) · [EN](https://langlide.com/en/products/traffic-signal-poles) |
| LLD-EP96 | 交通电警杆 / Traffic enforcement pole | 9 | 6 | 8 | 32 | 500 | 4 | 30 | [中文](https://langlide.com/products/traffic-enforcement-poles) · [EN](https://langlide.com/en/products/traffic-enforcement-poles) |
| LLD-SL21 | 园区分隔带双臂智慧路灯 / Twin-Arm Smart Light for Campus Medians | 9 | 1.2 | 5 | 32 | 400 | 6 | 24 | [中文](https://langlide.com/products/smart-light/sl21-campus-double-arm) · [EN](https://langlide.com/en/products/smart-light/sl21-campus-double-arm) |
| LLD-SL22 | 斜切刀锋双臂智慧园区路灯（9 m，双侧各 100 W） / Chamfered Blade Twin-Arm Campus Smart Pole, 9 m, 100 W per Side | 9 | 1.8 | 5 | 38 | 400 | 8 | 24 | [中文](https://langlide.com/products/smart-light/sl22-chamfer-blade-campus) · [EN](https://langlide.com/en/products/smart-light/sl22-chamfer-blade-campus) |
| LLD-SL23 | 12 m 多腔滑槽方柱智慧综合杆（150 W 快速路照明） / 12 m Multi-Channel Slotted Smart Pole for Expressway Lighting, 150 W | 12 | 1.6 | 6 | 32 | 520 | 8 | 24 | [中文](https://langlide.com/products/smart-light/sl23-expressway-slotted-column) · [EN](https://langlide.com/en/products/smart-light/sl23-expressway-slotted-column) |
| LLD-SL24 | 9米100瓦飞檐双臂智慧园区路灯 / 9 m 100 W Upturned-Eave Twin-Arm Smart Campus Light | 9 | 2.1 | 5 | 36 | 400 | 6 | 24 | [中文](https://langlide.com/products/smart-light/upturned-eave-campus-median) · [EN](https://langlide.com/en/products/smart-light/upturned-eave-campus-median) |
| LLD-SL25 | 12米150瓦双层飞翼快速路智慧杆 / 12 m 150 W Twin-Fin Expressway Smart Pole | 12 | 2.4 | 5.5 | 40 | 470 | 8 | 24 | [中文](https://langlide.com/products/smart-light/swept-wing-expressway-radar) · [EN](https://langlide.com/en/products/smart-light/swept-wing-expressway-radar) |
| LLD-SL26 | 9米120瓦沿海C形连续冷弯智慧路灯 / 9 m 120 W Coastal C-Arc Smart Street Light | 9 | 1.65 | 4.5 | 38 | 380 | 6 | 22 | [中文](https://langlide.com/products/smart-light/coastal-continuous-arc-weather) · [EN](https://langlide.com/en/products/smart-light/coastal-continuous-arc-weather) |
| LLD-SL27 | 11米180瓦斜切折臂高低双幅充电智慧路灯 / 11 m Stepped Blade-Arm Charging Streetlight | 11 | 2 | 4.5 | 34 | 410 | 8 | 22 | [中文](https://langlide.com/products/smart-light/stepped-arms-kerbside-charging) · [EN](https://langlide.com/en/products/smart-light/stepped-arms-kerbside-charging) |
| LLD-SL28 | 8米60瓦连续冷弯C形臂滨水绿道智慧灯杆 / 8 m 60 W Cold-Bent C-Arm Greenway Smart Pole | 8 | 1 | 4 | 30 | 330 | 6 | 20 | [中文](https://langlide.com/products/smart-light/waterfront-cold-bent-greenway) · [EN](https://langlide.com/en/products/smart-light/waterfront-cold-bent-greenway) |
| LLD-SL29 | 12米200瓦浪花弧臂能见度智慧路灯 / 12 m 200 W Wave-Arm Visibility Smart Street Light | 12 | 2.2 | 5 | 35 | 420 | 8 | 20 | [中文](https://langlide.com/products/smart-light/cresting-wave-interchange-visibility) · [EN](https://langlide.com/en/products/smart-light/cresting-wave-interchange-visibility) |
| LLD-SL30 | 10米140瓦浪花弧臂竖屏智慧路灯 / 10 m 140 W Wave-Arm Smart Pole with Display | 10 | 1.75 | 5 | 34 | 410 | 8 | 24 | [中文](https://langlide.com/products/smart-light/waterfront-wave-arm-portrait-display) · [EN](https://langlide.com/en/products/smart-light/waterfront-wave-arm-portrait-display) |
| LLD-SL31 | 7米70瓦鱼骨穿孔单臂校园智慧路灯 / 7 m 70 W Perforated Fishbone Campus Smart Light | 7 | 1.1 | 4 | 36 | 340 | 6 | 20 | [中文](https://langlide.com/products/smart-light/perforated-fishbone-campus-path) · [EN](https://langlide.com/en/products/smart-light/perforated-fishbone-campus-path) |
| LLD-SL32 | 13米240瓦激光回纹窗格快速路智慧杆 / 13 m 240 W Laser-Cut Fretwork Expressway Smart Pole | 13 | 2.5 | 5.5 | 36 | 480 | 8 | 24 | [中文](https://langlide.com/products/smart-light/elevated-expressway-fretwork-radar) · [EN](https://langlide.com/en/products/smart-light/elevated-expressway-fretwork-radar) |
| LLD-SL33 | 9.5米港区祥云铸铝托臂双臂智慧路灯 / 9.5 m Port Smart Light with Twin Cast Scroll Brackets | 9.5 | 1.45 | 5 | 40 | 400 | 8 | 24 | [中文](https://langlide.com/products/smart-light/port-cloud-scroll-twin-arm) · [EN](https://langlide.com/en/products/smart-light/port-cloud-scroll-twin-arm) |
| LLD-SL34 | 11米220瓦方宫灯顶帽双臂引桥智慧杆 / 11 m 220 W Twin Lantern-Crown Bridge Smart Pole | 11 | 1.8 | 5.5 | 40 | 460 | 8 | 24 | [中文](https://langlide.com/products/smart-light/bridge-approach-lantern-crown) · [EN](https://langlide.com/en/products/smart-light/bridge-approach-lantern-crown) |
| LLD-SL35 | 6.5米50瓦青铜竹节单臂智慧步行街灯杆 / 6.5 m 50 W Bronze Bamboo Smart Walkway Pole | 6.5 | 0.8 | 3.5 | 32 | 320 | 4 | 20 | [中文](https://langlide.com/products/smart-light/heritage-walkway-bronze-bamboo) · [EN](https://langlide.com/en/products/smart-light/heritage-walkway-bronze-bamboo) |
| LLD-SL36 | 10.5米斜切折臂高低双幅充电智慧路灯 / 10.5 m High-Low Folded-Arm EV Smart Street Light | 10.5 | 2.3 | 5 | 38 | 440 | 8 | 24 | [中文](https://langlide.com/products/smart-light/central-avenue-stepped-arms-shared-charging) · [EN](https://langlide.com/en/products/smart-light/central-avenue-stepped-arms-shared-charging) |
| LLD-SL37 | 14米260瓦银杏舒叶单臂站前广场智慧杆 / 14 m 260 W Ginkgo-Leaf Forecourt Smart Pole | 14 | 2.2 | 6 | 38 | 500 | 8 | 24 | [中文](https://langlide.com/products/smart-light/ginkgo-arm-station-forecourt) · [EN](https://langlide.com/en/products/smart-light/ginkgo-arm-station-forecourt) |
| LLD-HM22 | 20米600瓦服务区升降式高杆灯 / 20 m 600 W Lowering High Mast for Service Areas | 20 | — | 8 | 35 | 700 | 8 | 30 | [中文](https://langlide.com/products/high-mast/service-yard-20m-600w) · [EN](https://langlide.com/en/products/high-mast/service-yard-20m-600w) |
| LLD-HM24 | 35米1600瓦枢纽互通升降式高杆灯 / 35 m 1600 W Lowering-Ring Interchange Lighting Mast | 35 | — | 12 | 40 | 1020 | 12 | 36 | [中文](https://langlide.com/products/high-mast/interchange-35m-1600w) · [EN](https://langlide.com/en/products/high-mast/interchange-35m-1600w) |
| LLD-HM26 | LANGLIDE 15米450瓦广场升降式高杆灯 / LANGLIDE 15 m 450 W Lowering High-Mast Plaza Light | 15 | — | 7 | 32 | 620 | 8 | 24 | [中文](https://langlide.com/products/high-mast/plaza-15m-450w) · [EN](https://langlide.com/en/products/high-mast/plaza-15m-450w) |
| LLD-HM27 | 18米600瓦匝道半截光升降式高杆灯 / 18 m 600 W Semi-Cutoff Ramp High Mast | 18 | — | 8 | 35 | 650 | 8 | 27 | [中文](https://langlide.com/products/high-mast/interchange-ramp-asymmetric-cutoff) · [EN](https://langlide.com/en/products/high-mast/interchange-ramp-asymmetric-cutoff) |
| LLD-HM28 | 25米1000瓦编组站升降式高杆灯 / 25 m 1000 W Lowering Rail Yard High Mast | 25 | — | 10 | 38 | 820 | 12 | 30 | [中文](https://langlide.com/products/high-mast/rail-yard-wide-flood) · [EN](https://langlide.com/en/products/high-mast/rail-yard-wide-flood) |
| LLD-HM29 | 28米1200瓦停机坪外围截光高杆灯 / 28 m 1200 W Apron Perimeter Cutoff High Mast | 28 | — | 10 | 38 | 900 | 12 | 30 | [中文](https://langlide.com/products/high-mast/apron-perimeter-asymmetric-cutoff) · [EN](https://langlide.com/en/products/high-mast/apron-perimeter-asymmetric-cutoff) |
| LLD-HM30 | 40米2000瓦跨海大桥互通升降式高杆灯 / 40 m 2000 W Coastal Interchange Lowering Mast | 40 | — | 14 | 42 | 1180 | 16 | 36 | [中文](https://langlide.com/products/high-mast/coastal-interchange-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/coastal-interchange-lowering-ring) |
| LLD-HM31 | 22米800瓦重卡停车场升降式高杆灯 / 22 m 800 W Lowering High Mast for Truck Yards | 22 | — | 8 | 35 | 740 | 12 | 30 | [中文](https://langlide.com/products/high-mast/bonded-truck-yard-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/bonded-truck-yard-lowering-ring) |
| LLD-HM32 | 32米1500瓦体育广场升降式高杆灯 / 32 m 1500 W Sports Plaza Lowering High Mast | 32 | — | 12 | 36 | 920 | 12 | 30 | [中文](https://langlide.com/products/high-mast/sports-plaza-symmetric-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/sports-plaza-symmetric-lowering-ring) |
| LLD-HM33 | 16米500瓦公交场站升降式高杆灯 / 16 m 500 W Bus Depot Lowering High Mast | 16 | — | 7 | 32 | 560 | 8 | 24 | [中文](https://langlide.com/products/high-mast/bus-depot-charging-yard) · [EN](https://langlide.com/en/products/high-mast/bus-depot-charging-yard) |
| LLD-HM34 | 24米1080瓦沿海散货泊位截光升降式高杆灯 / 24 m 1080 W Coastal Berth Cutoff High Mast | 24 | — | 9 | 40 | 760 | 12 | 30 | [中文](https://langlide.com/products/high-mast/coastal-bulk-berth-cutoff) · [EN](https://langlide.com/en/products/high-mast/coastal-bulk-berth-cutoff) |
| LLD-HM35 | 26米1400瓦铁路集装箱场升降式高杆灯 / 26 m 1400 W Rail Container Yard Lowering High Mast | 26 | — | 10 | 38 | 800 | 12 | 30 | [中文](https://langlide.com/products/high-mast/inland-rail-port-gantry-yard) · [EN](https://langlide.com/en/products/high-mast/inland-rail-port-gantry-yard) |
| LLD-HM36 | 36米2400瓦全互通枢纽升降式高杆灯 / 36 m 2400 W Interchange Lowering High Mast | 36 | — | 12 | 42 | 1080 | 16 | 36 | [中文](https://langlide.com/products/high-mast/multilevel-interchange-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/multilevel-interchange-lowering-ring) |
| LLD-HM37 | 19米720瓦装卸场外围升降式高杆灯 / 19 m 720 W Loading Yard Lowering High Mast | 19 | — | 8 | 36 | 680 | 8 | 27 | [中文](https://langlide.com/products/high-mast/chemical-yard-perimeter-cutoff) · [EN](https://langlide.com/en/products/high-mast/chemical-yard-perimeter-cutoff) |
| LLD-HM38 | 30米1800瓦集装箱堆场升降式高杆灯 / 30 m 1800 W Container Yard Lowering High Mast | 30 | — | 10 | 42 | 920 | 12 | 36 | [中文](https://langlide.com/products/high-mast/automated-container-yard-lowering-ring) · [EN](https://langlide.com/en/products/high-mast/automated-container-yard-lowering-ring) |
| LLD-SS23 | 高寒双向干道 10 m 分体式 AI 太阳能路灯 / Cold-Climate 10 m Split Solar Street Light for Two-Way Arterials | 10 | 1.8 | 4.5 | 32 | 380 | 6 | 24 | [中文](https://langlide.com/products/split-solar/ss23-cold-climate-arterial) · [EN](https://langlide.com/en/products/split-solar/ss23-cold-climate-arterial) |
| LLD-SS24 | 乡镇主路长阴雨型 7 m 分体式 AI 太阳能路灯 / 7 m Split Solar Street Light with AI-Based Adaptive Control for Township Main Roads During Prolonged Rain | 7 | 1.2 | 4 | 32 | 300 | 4 | 20 | [中文](https://langlide.com/products/split-solar/ss24-township-road) · [EN](https://langlide.com/en/products/split-solar/ss24-township-road) |
| LLD-SS25 | LANGLIDE 梅雨季储能增强型8米分体式太阳能路灯 / LANGLIDE 8 m Split Solar Street Light with Extended Monsoon Reserve | 8 | 1 | 4 | 34 | 360 | 4 | 20 | [中文](https://langlide.com/products/split-solar/ss25-monsoon-reserve) · [EN](https://langlide.com/en/products/split-solar/ss25-monsoon-reserve) |
| LLD-SS26 | 6米40瓦村道分体式太阳能路灯 / 6 m 40 W Split Solar Street Light | 6 | 0.8 | 3.2 | 30 | 260 | 4 | 18 | [中文](https://langlide.com/products/split-solar/narrow-rural-lane) · [EN](https://langlide.com/en/products/split-solar/narrow-rural-lane) |
| LLD-SS27 | 10米120瓦工业园区中央分隔带双臂分体式太阳能路灯 / 10 m 120 W Twin-Arm Split Solar Street Light | 10 | 1.6 | 5 | 35 | 410 | 6 | 24 | [中文](https://langlide.com/products/split-solar/industrial-median-twin-arm) · [EN](https://langlide.com/en/products/split-solar/industrial-median-twin-arm) |
| LLD-SS28 | 8米90瓦抗风沙分体式太阳能路灯 / 8 m 90 W Desert Road Split Solar Street Light | 8 | 1.2 | 4.5 | 38 | 360 | 6 | 20 | [中文](https://langlide.com/products/split-solar/windblown-desert-road) · [EN](https://langlide.com/en/products/split-solar/windblown-desert-road) |
| LLD-SS29 | 11米140瓦省道快速路分体式太阳能路灯 / 11 m 140 W Split Solar Expressway Light | 11 | 2 | 5 | 35 | 425 | 6 | 24 | [中文](https://langlide.com/products/split-solar/provincial-expressway-longitudinal-beam) · [EN](https://langlide.com/en/products/split-solar/provincial-expressway-longitudinal-beam) |
| LLD-SS30 | 7米60瓦盘山公路暖光分体式太阳能路灯 / 7 m 60 W Warm Split Solar Mountain Road Light | 7 | 1 | 4 | 35 | 320 | 4 | 22 | [中文](https://langlide.com/products/split-solar/warm-light-mountain-bends) · [EN](https://langlide.com/en/products/split-solar/warm-light-mountain-bends) |
| LLD-SS31 | 9米100瓦重卡通道防眩分体式太阳能路灯 / 9 m 100 W Freight Lane Split Solar Street Light | 9 | 1.4 | 4.5 | 32 | 370 | 6 | 20 | [中文](https://langlide.com/products/split-solar/freight-lane-glare-control) · [EN](https://langlide.com/en/products/split-solar/freight-lane-glare-control) |
| LLD-SS32 | 6.5米45瓦山地旅游公路暖光分体式太阳能路灯 / 6.5 m 45 W Warm-White Split Solar Road Light | 6.5 | 0.9 | 3.5 | 30 | 280 | 4 | 20 | [中文](https://langlide.com/products/split-solar/misty-mountain-tourist-road) · [EN](https://langlide.com/en/products/split-solar/misty-mountain-tourist-road) |
| LLD-SS33 | 8米70瓦自加热分体式太阳能乡道路灯 / 8 m 70 W Self-Heating Split Solar Road Light | 8 | 1.25 | 4 | 35 | 360 | 6 | 20 | [中文](https://langlide.com/products/split-solar/cold-climate-rural-road) · [EN](https://langlide.com/en/products/split-solar/cold-climate-rural-road) |
| LLD-SS34 | 10米110瓦海堤分体式太阳能路灯 / 10 m 110 W Seawall Split Solar Street Light | 10 | 1.4 | 5 | 40 | 400 | 8 | 20 | [中文](https://langlide.com/products/split-solar/coastal-seawall-longitudinal-lighting) · [EN](https://langlide.com/en/products/split-solar/coastal-seawall-longitudinal-lighting) |
| LLD-SS35 | 7.5米55瓦渔港环岛路分体式太阳能路灯 / 7.5 m 55 W Harbor Split Solar Street Light | 7.5 | 0.9 | 4 | 38 | 360 | 6 | 22 | [中文](https://langlide.com/products/split-solar/island-fishing-port) · [EN](https://langlide.com/en/products/split-solar/island-fishing-port) |
| LLD-SS36 | 9.5米130瓦开发区主干道分体式太阳能路灯 / 9.5 m 130 W Split Solar Arterial Street Light | 9.5 | 1.5 | 5 | 35 | 380 | 6 | 22 | [中文](https://langlide.com/products/split-solar/bifacial-arterial-road) · [EN](https://langlide.com/en/products/split-solar/bifacial-arterial-road) |
| LLD-SS37 | 12米150瓦重载干道分体式太阳能路灯 / 12 m 150 W Heavy Haul Solar Street Light | 12 | 1.8 | 5.5 | 38 | 430 | 8 | 24 | [中文](https://langlide.com/products/split-solar/heavy-haul-border-road) · [EN](https://langlide.com/en/products/split-solar/heavy-haul-border-road) |
| LLD-IS24 | 8 m 倒角款一体化太阳能路灯（60 W / 150 Wp / 640 Wh） / 8 m Chamfered All-in-One Solar Street Light (60 W / 150 Wp / 640 Wh) | 8 | 0.45 | 3.5 | 32 | 320 | 4 | 20 | [中文](https://langlide.com/products/integrated-solar/is24-dj-8m-type-iii-m) · [EN](https://langlide.com/en/products/integrated-solar/is24-dj-8m-type-iii-m) |
| LLD-IS25 | 6 m 园区一体化太阳能路灯（压铸铝款，45 W） / 6 m Die-Cast Integrated Solar Street Light, 45 W | 6 | 0.55 | 3.2 | 34 | 260 | 4 | 20 | [中文](https://langlide.com/products/integrated-solar/is25-yzct-6m-type-ii-m) · [EN](https://langlide.com/en/products/integrated-solar/is25-yzct-6m-type-ii-m) |
| LLD-IS26 | LANGLIDE 5 m 垂直套筒一体式乡村道路太阳能路灯 / LANGLIDE 5 m Vertical-Socket Solar Street Light for Rural Roads | 5 | 0.32 | 3 | 30 | 240 | 4 | 16 | [中文](https://langlide.com/products/integrated-solar/is26-5m-vertical-socket) · [EN](https://langlide.com/en/products/integrated-solar/is26-5m-vertical-socket) |
| LLD-IS27 | 7米70瓦次干道一体化太阳能路灯 / 7 m 70 W All-in-One Solar Street Light | 7 | 0.65 | 3.5 | 32 | 300 | 4 | 20 | [中文](https://langlide.com/products/integrated-solar/secondary-road-forward-throw) · [EN](https://langlide.com/en/products/integrated-solar/secondary-road-forward-throw) |
| LLD-IS28 | 6米50瓦镂空散热一体化太阳能路灯 / 6 m 50 W Vented All-in-One Solar Street Light | 6 | 0.48 | 3.5 | 32 | 270 | 4 | 20 | [中文](https://langlide.com/products/integrated-solar/vented-housing-industrial-access-road) · [EN](https://langlide.com/en/products/integrated-solar/vented-housing-industrial-access-road) |
| LLD-IS29 | 5.5米40瓦暖白光一体化太阳能步道灯 / 5.5 m 40 W Warm White Integrated Solar Path Light | 5.5 | 0.4 | 3.2 | 32 | 260 | 4 | 18 | [中文](https://langlide.com/products/integrated-solar/warm-white-village-footpath) · [EN](https://langlide.com/en/products/integrated-solar/warm-white-village-footpath) |
| LLD-IS30 | 6米35瓦垂直套筒一体式太阳能路灯 / 6 m 35 W Vertical-Socket Solar Street Light | 6 | 0.36 | 3.2 | 30 | 250 | 4 | 18 | [中文](https://langlide.com/products/integrated-solar/vertical-socket-village-branch-road) · [EN](https://langlide.com/en/products/integrated-solar/vertical-socket-village-branch-road) |
| LLD-IS31 | 8米80瓦广角一体化太阳能路灯 / 8 m 80 W Wide-Beam Solar Street Light | 8 | 0.55 | 4 | 32 | 300 | 4 | 20 | [中文](https://langlide.com/products/integrated-solar/wide-road-long-throw) · [EN](https://langlide.com/en/products/integrated-solar/wide-road-long-throw) |
| LLD-IS32 | 7.5米65瓦沿海镂空散热一体化太阳能路灯 / 7.5 m 65 W Coastal Solar Street Light | 7.5 | 0.5 | 4 | 35 | 300 | 4 | 20 | [中文](https://langlide.com/products/integrated-solar/coastal-vented-access-road) · [EN](https://langlide.com/en/products/integrated-solar/coastal-vented-access-road) |
| LLD-IS33 | 6.5米55瓦防眩一体化太阳能路灯 / 6.5 m 55 W Low-Glare Solar Street Light | 6.5 | 0.6 | 3.5 | 32 | 280 | 4 | 20 | [中文](https://langlide.com/products/integrated-solar/low-glare-collector-road) · [EN](https://langlide.com/en/products/integrated-solar/low-glare-collector-road) |
| LLD-IS34 | 5.5米25瓦垂直套筒一体式太阳能绿道灯 / 5.5 m 25 W All-in-One Solar Greenway Light | 5.5 | 0.28 | 3 | 30 | 240 | 4 | 16 | [中文](https://langlide.com/products/integrated-solar/warm-white-park-greenway) · [EN](https://langlide.com/en/products/integrated-solar/warm-white-park-greenway) |
| LLD-GL23 | 3.5米蜂窝防眩步行街庭院灯 / 3.5 m Honeycomb-Shielded Pedestrian Street Light | 3.5 | 0.45 | 3 | 30 | 200 | 4 | 16 | [中文](https://langlide.com/products/garden-light/gl23-pedestrian) · [EN](https://langlide.com/en/products/garden-light/gl23-pedestrian) |
| LLD-GL24 | 5米50瓦双面防眩校园庭院灯 / 5 m 50 W Campus Garden Light with Bilateral Glare Shields | 5 | 0.35 | 3.5 | 32 | 280 | 4 | 18 | [中文](https://langlide.com/products/garden-light/gl24-campus) · [EN](https://langlide.com/en/products/garden-light/gl24-campus) |
| LLD-GL25 | 3米20瓦滨水栈道暖光庭院灯 / 3 m 20 W Warm-White Waterfront Boardwalk Light | 3 | — | 3 | 30 | 205 | 4 | 16 | [中文](https://langlide.com/products/garden-light/gl25-wetland-boardwalk) · [EN](https://langlide.com/en/products/garden-light/gl25-wetland-boardwalk) |
| LLD-GL26 | 4米35瓦新中式防眩庭院灯 / 4 m 35 W Heritage Courtyard Lantern | 4 | — | 3 | 34 | 220 | 4 | 16 | [中文](https://langlide.com/products/garden-light/heritage-square-lantern) · [EN](https://langlide.com/en/products/garden-light/heritage-square-lantern) |
| LLD-GL27 | 4.5米55瓦非对称通道庭院灯 / 4.5 m 55 W Asymmetric Walkway Light | 4.5 | 0.6 | 3.5 | 32 | 240 | 4 | 16 | [中文](https://langlide.com/products/garden-light/asymmetric-plaza-walkway) · [EN](https://langlide.com/en/products/garden-light/asymmetric-plaza-walkway) |
| LLD-GL28 | 3.5米30瓦沿海绿道庭院灯 / 3.5 m 30 W Coastal Greenway Light | 3.5 | 0.4 | 3 | 35 | 220 | 4 | 16 | [中文](https://langlide.com/products/garden-light/coastal-greenway-short-throw) · [EN](https://langlide.com/en/products/garden-light/coastal-greenway-short-throw) |
| LLD-GL29 | 5米55瓦广场方形配光庭院灯 / 5 m 55 W Civic Plaza Post-Top Light | 5 | — | 3.5 | 32 | 220 | 4 | 16 | [中文](https://langlide.com/products/garden-light/civic-plaza-square-distribution) · [EN](https://langlide.com/en/products/garden-light/civic-plaza-square-distribution) |
| LLD-GL30 | 4米28瓦医院康养步道低频闪庭院灯 / 4 m 28 W Low-Flicker Hospital Path Light | 4 | 0.7 | 3 | 32 | 220 | 4 | 16 | [中文](https://langlide.com/products/garden-light/hospital-recovery-walkway) · [EN](https://langlide.com/en/products/garden-light/hospital-recovery-walkway) |
| LLD-GL31 | 3米20瓦短臂防眩景区步道庭院灯 / 3 m 20 W Short-Arm Scenic Path Light | 3 | 0.25 | 3 | 30 | 210 | 4 | 16 | [中文](https://langlide.com/products/garden-light/scenic-short-throw-pathway) · [EN](https://langlide.com/en/products/garden-light/scenic-short-throw-pathway) |
| LLD-TC21 | 15 m 沿江高速 5G 通信美化单管杆 / 15 m Riverside Expressway 5G Monopole | 15 | — | 7 | 60 | 620 | 8 | 27 | [中文](https://langlide.com/products/telecom-tower/15m-river-expressway) · [EN](https://langlide.com/en/products/telecom-tower/15m-river-expressway) |
| LLD-TC22 | 15 m 沿江高速双层内置天线美化通信单管杆 / 15 m River Expressway Concealed Dual-Bay 5G Monopole | 15 | — | 7 | 60 | 640 | 8 | 27 | [中文](https://langlide.com/products/telecom-tower/15m-river-dual-bay) · [EN](https://langlide.com/en/products/telecom-tower/15m-river-dual-bay) |
| LLD-TC23 | 30米沿海强台风区双平台通信单管塔 / 30 m Coastal Dual-Platform Telecom Monopole | 30 | — | 12 | 62 | 1120 | 16 | 33 | [中文](https://langlide.com/products/telecom-tower/30m-coastal-dual-platform) · [EN](https://langlide.com/en/products/telecom-tower/30m-coastal-dual-platform) |
| LLD-TC24 | 12米站前单层贴杆天线通信单管塔 / 12 m Single-Tier Station Forecourt Telecom Monopole | 12 | 0.2 | 6.5 | 60 | 520 | 8 | 24 | [中文](https://langlide.com/products/telecom-tower/station-forecourt-low-profile) · [EN](https://langlide.com/en/products/telecom-tower/station-forecourt-low-profile) |
| LLD-TC25 | 22米绿地景观美化型5G通信单管塔 / 22 m Parkland 5G Monopole | 22 | — | 9 | 60 | 860 | 12 | 30 | [中文](https://langlide.com/products/telecom-tower/parkland-concealed-feeder) · [EN](https://langlide.com/en/products/telecom-tower/parkland-concealed-feeder) |
| LLD-TC26 | 20米三运营商共享单平台5G通信单管塔 / 20 m Shared 5G Macrocell Monopole | 20 | 0.45 | 8 | 60 | 940 | 12 | 30 | [中文](https://langlide.com/products/telecom-tower/urban-shared-macro-platform) · [EN](https://langlide.com/en/products/telecom-tower/urban-shared-macro-platform) |
| LLD-TC27 | 28米桥头双层抱杆平台5G通信单管塔 / 28 m Dual-Level Bridgehead 5G Monopole | 28 | 0.32 | 10 | 60 | 1040 | 16 | 30 | [中文](https://langlide.com/products/telecom-tower/river-bridge-dual-level) · [EN](https://langlide.com/en/products/telecom-tower/river-bridge-dual-level) |
| LLD-TC28 | 35米港区双平台5G通信单管塔 / 35 m Dual-Platform Port 5G Monopole | 35 | 0.35 | 14 | 63 | 1320 | 16 | 36 | [中文](https://langlide.com/products/telecom-tower/port-offshore-coverage) · [EN](https://langlide.com/en/products/telecom-tower/port-offshore-coverage) |
| LLD-TC29 | 16米地铁站区多网共杆5G通信单管塔 / 16 m Metro Shared-Antenna 5G Monopole | 16 | 0.28 | 8 | 60 | 680 | 12 | 27 | [中文](https://langlide.com/products/telecom-tower/metro-shared-antenna) · [EN](https://langlide.com/en/products/telecom-tower/metro-shared-antenna) |
| LLD-TC30 | 24米工业园区5G专网通信单管塔 / 24 m Industrial 5G Private Network Monopole | 24 | 0.3 | 10 | 61 | 980 | 12 | 30 | [中文](https://langlide.com/products/telecom-tower/industrial-private-network) · [EN](https://langlide.com/en/products/telecom-tower/industrial-private-network) |
| LLD-TC31 | 14米商街隐蔽天线通信单管杆 / 14 m Concealed Antenna Monopole | 14 | — | 7.5 | 61 | 640 | 8 | 27 | [中文](https://langlide.com/products/telecom-tower/retail-district-concealed-antenna) · [EN](https://langlide.com/en/products/telecom-tower/retail-district-concealed-antenna) |
| LLD-TC32 | 17米港口岸桥区5G专网通信单管塔 / 17 m Quayside 5G Private Network Monopole | 17 | 0.22 | 8 | 61 | 700 | 12 | 27 | [中文](https://langlide.com/products/telecom-tower/quayside-crane-private-network) · [EN](https://langlide.com/en/products/telecom-tower/quayside-crane-private-network) |
| LLD-TC33 | 19米沿海高速服务区单平台5G通信单管塔 / 19 m Coastal Service Area 5G Monopole | 19 | 0.25 | 8.5 | 62 | 840 | 12 | 30 | [中文](https://langlide.com/products/telecom-tower/coastal-interchange-single-platform) · [EN](https://langlide.com/en/products/telecom-tower/coastal-interchange-single-platform) |
| LLD-TC34 | 26米铁路干线单平台5G-R通信塔 / 26 m Rail Mainline 5G-R Monopole | 26 | 0.18 | 10 | 61 | 1040 | 16 | 30 | [中文](https://langlide.com/products/telecom-tower/rail-mainline-single-platform) · [EN](https://langlide.com/en/products/telecom-tower/rail-mainline-single-platform) |
| LLD-TC35 | 32米林区应急通信双平台微波中继塔 / 32 m Forest Microwave Relay Monopole | 32 | 0.4 | 12 | 63 | 1220 | 16 | 33 | [中文](https://langlide.com/products/telecom-tower/forest-ridge-microwave-relay) · [EN](https://langlide.com/en/products/telecom-tower/forest-ridge-microwave-relay) |
| LLD-TC36 | 38米跨海通道双平台5G通信单管塔 / 38 m Sea Crossing Dual-Platform 5G Monopole | 38 | 0.3 | 14 | 64 | 1320 | 16 | 36 | [中文](https://langlide.com/products/telecom-tower/sea-crossing-dual-platform) · [EN](https://langlide.com/en/products/telecom-tower/sea-crossing-dual-platform) |
| LLD-PW21 | 18米沿海配网双层横担耐张钢管杆 / 18 m Coastal Distribution Strain Pole with Two Crossarm Levels | 18 | 1.45 | 10 | 60 | 760 | 12 | 30 | [中文](https://langlide.com/products/power-tower/coastal-strain-pw21) · [EN](https://langlide.com/en/products/power-tower/coastal-strain-pw21) |
| LLD-PW22 | 20米沿海化工区35千伏双回路直线钢管杆 / 20 m 35 kV Double-Circuit Tangent Steel Pole for Coastal Chemical Plants | 20 | 1.85 | 10 | 62 | 900 | 16 | 30 | [中文](https://langlide.com/products/power-tower/coastal-double-circuit-pw22) · [EN](https://langlide.com/en/products/power-tower/coastal-double-circuit-pw22) |
| LLD-PW23 | 13.5米抗台风10千伏双回路耐张转角钢管杆 / 13.5 m Typhoon-Resistant 10 kV Double-Circuit Angle Strain Steel Pole | 13.5 | 1.2 | 8 | 64 | 800 | 10 | 27 | [中文](https://langlide.com/products/power-tower/urban-10kv-angle-pw23) · [EN](https://langlide.com/en/products/power-tower/urban-10kv-angle-pw23) |
| LLD-PW24 | 10米变电站出线电缆终端钢管杆 / 10 m Substation Cable Termination Pole | 10 | 0.75 | 6.5 | 60 | 540 | 8 | 24 | [中文](https://langlide.com/products/power-tower/substation-cable-termination) · [EN](https://langlide.com/en/products/power-tower/substation-cable-termination) |
| LLD-PW25 | 24米110千伏城市跨路耐张钢管杆 / 24 m 110 kV Road Crossing Strain Pole | 24 | 2.8 | 12 | 62 | 1040 | 16 | 33 | [中文](https://langlide.com/products/power-tower/urban-road-crossing-strain) · [EN](https://langlide.com/en/products/power-tower/urban-road-crossing-strain) |
| LLD-PW26 | 16米10千伏双回路高速公路跨越钢管杆 / 16 m 10 kV Double-Circuit Highway Crossing Pole | 16 | 1.65 | 8 | 60 | 820 | 12 | 27 | [中文](https://langlide.com/products/power-tower/highway-crossing-double-circuit) · [EN](https://langlide.com/en/products/power-tower/highway-crossing-double-circuit) |
| LLD-PW27 | 22米35千伏港区直线钢管杆 / 22 m 35 kV Harbour Tangent Pole | 22 | 2.1 | 11 | 61 | 1000 | 16 | 30 | [中文](https://langlide.com/products/power-tower/harbour-salt-exposure-tangent) · [EN](https://langlide.com/en/products/power-tower/harbour-salt-exposure-tangent) |
| LLD-PW28 | 14米10千伏双回分支钢管杆 / 14 m 10 kV Double-Circuit Branch Pole | 14 | 1.35 | 7.5 | 60 | 690 | 10 | 27 | [中文](https://langlide.com/products/power-tower/rural-double-circuit-branch) · [EN](https://langlide.com/en/products/power-tower/rural-double-circuit-branch) |
| LLD-PW29 | 26米110千伏沿江单回路直线钢管杆 / 26 m 110 kV Single-Circuit Tangent Pole | 26 | 3 | 12 | 63 | 1040 | 16 | 33 | [中文](https://langlide.com/products/power-tower/river-corridor-single-circuit) · [EN](https://langlide.com/en/products/power-tower/river-corridor-single-circuit) |
| LLD-PW30 | 11米10千伏架空入地电缆终端钢管杆 / 11 m 10 kV Cable Transition Pole | 11 | 1 | 7 | 61 | 560 | 8 | 24 | [中文](https://langlide.com/products/power-tower/urban-cable-transition) · [EN](https://langlide.com/en/products/power-tower/urban-cable-transition) |
| LLD-PW31 | 13米10千伏双回分支带断路器钢管杆 / 13 m 10 kV Double-Circuit Branch Pole with Breaker | 13 | 1.6 | 7.5 | 61 | 760 | 10 | 27 | [中文](https://langlide.com/products/power-tower/industrial-park-breaker-branch) · [EN](https://langlide.com/en/products/power-tower/industrial-park-breaker-branch) |
| LLD-PW32 | 17米35千伏沿海单回路耐张转角钢管杆 / 17 m 35 kV Coastal Strain Angle Pole | 17 | 2.25 | 9 | 61 | 800 | 12 | 30 | [中文](https://langlide.com/products/power-tower/coastal-single-circuit-strain-angle) · [EN](https://langlide.com/en/products/power-tower/coastal-single-circuit-strain-angle) |
| LLD-PW33 | 19米35千伏轨道沿线双回路直线钢管杆 / 19 m 35 kV Rail Corridor Double-Circuit Pole | 19 | 1.5 | 10 | 62 | 880 | 12 | 30 | [中文](https://langlide.com/products/power-tower/rail-corridor-compact-tangent) · [EN](https://langlide.com/en/products/power-tower/rail-corridor-compact-tangent) |
| LLD-PW34 | 21米35千伏跨河双层横担耐张钢管杆 / 21 m 35 kV River Crossing Strain Pole | 21 | 2.6 | 10.5 | 61 | 980 | 16 | 30 | [中文](https://langlide.com/products/power-tower/river-crossing-long-span-strain) · [EN](https://langlide.com/en/products/power-tower/river-crossing-long-span-strain) |
| LLD-MP22 | 5米园区周界轻型L臂监控杆 / 5 m perimeter surveillance pole with light-duty L-arm | 5 | 1.5 | 3.5 | 30 | 260 | 4 | 20 | [中文](https://langlide.com/products/monitor-pole/mp22-perimeter-l-arm) · [EN](https://langlide.com/en/products/monitor-pole/mp22-perimeter-l-arm) |
| LLD-MP23 | 城市次干道双枪机八角监控杆 / Octagonal Dual-Camera Pole for Urban Secondary Roads | 6 | 2 | 4.5 | 32 | 320 | 4 | 20 | [中文](https://langlide.com/products/monitor-pole/mp23-dual-camera) · [EN](https://langlide.com/en/products/monitor-pole/mp23-dual-camera) |
| LLD-MP24 | 4.5米社区校园防攀爬监控杆 / 4.5 m Anti-Climb Surveillance Pole for Communities and Campuses | 4.5 | 1 | 4 | 30 | 300 | 4 | 20 | [中文](https://langlide.com/products/monitor-pole/mp24-community-campus) · [EN](https://langlide.com/en/products/monitor-pole/mp24-community-campus) |
| LLD-MP25 | 6.5米主干道低抖动八角监控杆 / 6.5 m Low-Vibration Octagonal Arterial Camera Pole | 6.5 | 3.5 | 5.5 | 35 | 430 | 8 | 20 | [中文](https://langlide.com/products/monitor-pole/arterial-flanged-cantilever) · [EN](https://langlide.com/en/products/monitor-pole/arterial-flanged-cantilever) |
| LLD-MP26 | 7.5米桥梁抗风振长臂监控杆 / 7.5 m Long-Reach Bridge Camera Pole | 7.5 | 4 | 6 | 38 | 450 | 8 | 24 | [中文](https://langlide.com/products/monitor-pole/coastal-bridge-long-reach) · [EN](https://langlide.com/en/products/monitor-pole/coastal-bridge-long-reach) |
| LLD-MP27 | 5.5米物流门岗球机与卡口双机位监控杆 / 5.5 m Logistics Gate Dual-Camera Pole | 5.5 | 1.5 | 4.5 | 32 | 310 | 4 | 20 | [中文](https://langlide.com/products/monitor-pole/logistics-gate-dual-camera) · [EN](https://langlide.com/en/products/monitor-pole/logistics-gate-dual-camera) |
| LLD-MP28 | 6米商业广场人流与高空抛物监测杆 / 6 m Plaza Crowd and Falling Object Camera Pole | 6 | 2.5 | 5 | 32 | 320 | 4 | 20 | [中文](https://langlide.com/products/monitor-pole/plaza-crowd-facade-monitoring) · [EN](https://langlide.com/en/products/monitor-pole/plaza-crowd-facade-monitoring) |
| LLD-MP29 | 7米港区收费广场耐盐雾短臂监控杆 / 7 m Salt-Resistant Port and Toll Plaza Camera Pole | 7 | 2 | 5.5 | 36 | 350 | 6 | 20 | [中文](https://langlide.com/products/monitor-pole/port-toll-salt-resistant-cantilever) · [EN](https://langlide.com/en/products/monitor-pole/port-toll-salt-resistant-cantilever) |
| LLD-MP30 | 5米绿道应急双机位监控杆 / 5 m Greenway Emergency Dual-Camera Pole | 5 | 1 | 4 | 30 | 250 | 4 | 20 | [中文](https://langlide.com/products/monitor-pole/greenway-emergency-dual-view) · [EN](https://langlide.com/en/products/monitor-pole/greenway-emergency-dual-view) |
| LLD-SP23 | 6米单悬臂景区园区交通指引标志杆 / 6 m Single-Cantilever Direction Sign Pole for Parks and Visitor Roads | 6 | 2.5 | 4.5 | 30 | 320 | 4 | 20 | [中文](https://langlide.com/products/sign-pole/sp23) · [EN](https://langlide.com/en/products/sign-pole/sp23) |
| LLD-ST21 | 6.5米短悬臂景区园区交通指引标志杆 / 6.5 m Short-Cantilever Traffic Guide Sign Pole | 6.5 | 2 | 4.5 | 32 | 350 | 4 | 20 | [中文](https://langlide.com/products/sign-pole/lld-st21) · [EN](https://langlide.com/en/products/sign-pole/lld-st21) |
| LLD-ST22 | 7米城市快速路双横梁F型悬臂指路标志杆 / 7 m Twin-Rail F-Type Cantilever Guide Sign Support for Urban Expressways | 7 | 5.5 | 6.5 | 35 | 500 | 8 | 27 | [中文](https://langlide.com/products/sign-pole/lld-st22) · [EN](https://langlide.com/en/products/sign-pole/lld-st22) |
| LLD-ST23 | 5.5米次干道短悬臂限速与禁令标志杆 / 5.5 m Short-Arm Regulatory Sign Pole | 5.5 | 2 | 4 | 30 | 320 | 4 | 20 | [中文](https://langlide.com/products/sign-pole/short-reach-regulatory) · [EN](https://langlide.com/en/products/sign-pole/short-reach-regulatory) |
| LLD-ST24 | 7.5米高速出入口双横梁悬臂标志杆 / 7.5 m Interchange Cantilever Sign Pole | 7.5 | 6.5 | 7.5 | 38 | 580 | 8 | 30 | [中文](https://langlide.com/products/sign-pole/long-reach-interchange) · [EN](https://langlide.com/en/products/sign-pole/long-reach-interchange) |
| LLD-ST25 | 6.5米物流园货运导流单悬臂标志杆 / 6.5 m Freight Yard Cantilever Sign Pole | 6.5 | 3.5 | 5.5 | 32 | 380 | 8 | 20 | [中文](https://langlide.com/products/sign-pole/freight-yard-single-cantilever) · [EN](https://langlide.com/en/products/sign-pole/freight-yard-single-cantilever) |
| LLD-ST26 | 6米滨海大道双横臂指路标志杆 / 6 m Coastal Twin-Arm Guide Sign Pole | 6 | 4 | 6 | 38 | 450 | 8 | 24 | [中文](https://langlide.com/products/sign-pole/coastal-twin-arm-guide) · [EN](https://langlide.com/en/products/sign-pole/coastal-twin-arm-guide) |
| LLD-ST27 | 7米双向六车道分道指示F型标志杆 / 7 m F-Type Lane Assignment Sign Pole | 7 | 6 | 7 | 35 | 500 | 8 | 24 | [中文](https://langlide.com/products/sign-pole/six-lane-directional-cantilever) · [EN](https://langlide.com/en/products/sign-pole/six-lane-directional-cantilever) |
| LLD-ST28 | 7.5米校园医院双横梁警示导向标志杆 / 7.5 m Campus and Hospital F-Arm Sign Pole | 7.5 | 4.5 | 6.5 | 36 | 460 | 8 | 24 | [中文](https://langlide.com/products/sign-pole/campus-hospital-twin-rail) · [EN](https://langlide.com/en/products/sign-pole/campus-hospital-twin-rail) |
| LLD-GP21 | 6.5米×3.5米增强抗风悬臂交通信号杆 / 6.5 m × 3.5 m Wind-Resistant Cantilever Traffic Signal Pole | 6.5 | 3.5 | 5 | 35 | 420 | 6 | 24 | [中文](https://langlide.com/products/signal-pole/lld-gp21) · [EN](https://langlide.com/en/products/signal-pole/lld-gp21) |
| LLD-GP22 | 7米×5.5米主干道八角悬臂交通信号杆 / 7 m Traffic Signal Pole with 5.5 m Octagonal Mast Arm | 7 | 5.5 | 6 | 32 | 460 | 8 | 24 | [中文](https://langlide.com/products/signal-pole/lld-gp22) · [EN](https://langlide.com/en/products/signal-pole/lld-gp22) |
| LLD-GP23 | 6米短悬臂丁字路口交通信号杆 / 6 m Short-Arm Traffic Signal Pole | 6 | 3 | 4.5 | 30 | 340 | 4 | 20 | [中文](https://langlide.com/products/signal-pole/compact-tee-junction) · [EN](https://langlide.com/en/products/signal-pole/compact-tee-junction) |
| LLD-GP24 | 8米杆高8米悬臂六车道路口八角信号杆 / 8 m Octagonal Signal Pole with 8 m Arm | 8 | 8 | 8 | 36 | 600 | 10 | 30 | [中文](https://langlide.com/products/signal-pole/wide-intersection-long-reach) · [EN](https://langlide.com/en/products/signal-pole/wide-intersection-long-reach) |
| LLD-GP25 | 7米沿海抗台风八角悬臂交通信号杆 / 7 m Coastal Cantilever Traffic Signal Pole | 7 | 6 | 6.5 | 38 | 520 | 8 | 27 | [中文](https://langlide.com/products/signal-pole/coastal-six-metre-cantilever) · [EN](https://langlide.com/en/products/signal-pole/coastal-six-metre-cantilever) |
| LLD-GP26 | 6.5米公交专用道优先信号悬臂杆 / 6.5 m Bus Priority Cantilever Signal Pole | 6.5 | 5 | 6 | 32 | 440 | 8 | 24 | [中文](https://langlide.com/products/signal-pole/bus-priority-radar-ready) · [EN](https://langlide.com/en/products/signal-pole/bus-priority-radar-ready) |
| LLD-GP27 | 7.5米商圈路口多相位组合信号杆 / 7.5 m Multiphase Traffic Signal Pole | 7.5 | 6.5 | 7 | 35 | 540 | 8 | 30 | [中文](https://langlide.com/products/signal-pole/commercial-intersection-multiphase) · [EN](https://langlide.com/en/products/signal-pole/commercial-intersection-multiphase) |
| LLD-GP28 | 6.2米校园过街双向人行灯悬臂杆 / 6.2 m School Crossing Signal Pole | 6.2 | 3.5 | 5 | 30 | 380 | 6 | 20 | [中文](https://langlide.com/products/signal-pole/school-pedestrian-crossing) · [EN](https://langlide.com/en/products/signal-pole/school-pedestrian-crossing) |
| LLD-SG24 | 6.5米×4米次干道单悬臂交通信号杆 / 6.5 m Traffic Signal Pole with 4 m Cantilever Arm | 6.5 | 4 | 5 | 30 | 400 | 6 | 24 | [中文](https://langlide.com/products/signal-pole/signal-pole-sg24) · [EN](https://langlide.com/en/products/signal-pole/signal-pole-sg24) |
| LLD-EP25 | 7.5米×5米城市主干道双卡口复合抓拍电警杆 / 7.5 m × 5 m Dual-Camera Enforcement Pole for Urban Arterials | 7.5 | 5 | 6 | 32 | 420 | 8 | 24 | [中文](https://langlide.com/products/enforcement-pole/ep25-dual-lane) · [EN](https://langlide.com/en/products/enforcement-pole/ep25-dual-lane) |
| LLD-EP26 | 8米×4米城市主干道双卡口抓拍电警杆 / 8 m × 4 m Urban Arterial Dual-Camera Enforcement Pole | 8 | 4 | 6 | 36 | 500 | 8 | 24 | [中文](https://langlide.com/products/enforcement-pole/ep26-compact-crossarm) · [EN](https://langlide.com/en/products/enforcement-pole/ep26-compact-crossarm) |
| LLD-EP27 | 7米单悬臂八角电警杆（内置弱电隔离仓） / 7 m Octagonal Enforcement Camera Pole with Segregated Data Compartment | 7 | 4 | 5.5 | 32 | 400 | 8 | 20 | [中文](https://langlide.com/products/enforcement-pole/ep27-four-metre-arm) · [EN](https://langlide.com/en/products/enforcement-pole/ep27-four-metre-arm) |
| LLD-EP28 | 7.5米双车道抓拍电警杆 / 7.5 m Dual-Lane Enforcement Pole | 7.5 | 6 | 6.5 | 35 | 440 | 8 | 24 | [中文](https://langlide.com/products/enforcement-pole/expressway-dual-lane-cantilever) · [EN](https://langlide.com/en/products/enforcement-pole/expressway-dual-lane-cantilever) |
| LLD-EP29 | 8米沿海主干道7米长悬臂八角电警杆 / 8 m Coastal Enforcement Pole with 7 m Arm | 8 | 7 | 7.5 | 38 | 520 | 8 | 30 | [中文](https://langlide.com/products/enforcement-pole/coastal-long-reach-octagonal) · [EN](https://langlide.com/en/products/enforcement-pole/coastal-long-reach-octagonal) |
| LLD-EP30 | 6.5米校园与商圈礼让行人抓拍电警杆 / 6.5 m Crosswalk Enforcement Pole | 6.5 | 3.5 | 5 | 30 | 360 | 8 | 20 | [中文](https://langlide.com/products/enforcement-pole/campus-crosswalk-short-reach) · [EN](https://langlide.com/en/products/enforcement-pole/campus-crosswalk-short-reach) |
| LLD-EP31 | 7米双排机位十字路口抓拍电警杆 / 7 m Dual-Row Intersection Enforcement Pole | 7 | 5.5 | 6.5 | 34 | 460 | 8 | 24 | [中文](https://langlide.com/products/enforcement-pole/dual-row-intersection-reach) · [EN](https://langlide.com/en/products/enforcement-pole/dual-row-intersection-reach) |
| LLD-EP32 | 8米高9米悬臂八角卡口电警杆 / 8 m Octagonal Enforcement Pole with 9 m Arm | 8 | 9 | 8.5 | 36 | 630 | 10 | 30 | [中文](https://langlide.com/products/enforcement-pole/eight-lane-long-reach) · [EN](https://langlide.com/en/products/enforcement-pole/eight-lane-long-reach) |
| LLD-EP33 | 6.8米国省道治超卡口电警杆 / 6.8 m Highway Overload Enforcement Pole | 6.8 | 4.5 | 6 | 35 | 420 | 8 | 24 | [中文](https://langlide.com/products/enforcement-pole/highway-overload-checkpoint) · [EN](https://langlide.com/en/products/enforcement-pole/highway-overload-checkpoint) |
| LLD-AC23 | 十字路口 48 V 自适应信号控制与闯红灯抓拍系统 / 48 V Adaptive Signal Control and Red-Light Capture System | 6.5 | 3.5 | 5 | 40 | 400 | 6 | 24 | [中文](https://langlide.com/products/ai-capture/ac23-48v-crossroads) · [EN](https://langlide.com/en/products/ai-capture/ac23-48v-crossroads) |

## 使用 Usage

静态页面，可直接用于 Hugging Face Static Space 或 GitHub Pages。Static page for HF Static Space / GitHub Pages; serve locally with python3 -m http.server.

## 测试 Tests

```
node tests/golden.test.js
```
黄金回归用例（正常工况 + 超限拒绝边界）已冻结。Frozen golden regression cases (normal + over-limit boundaries).

## 发布方 Publisher

**江苏朗利德光电有限公司**（Jiangsu Langlide Optoelectronics Co., Ltd.，LANGLIDE）· 统一社会信用代码 91321084091534314A · 中国江苏省扬州市高邮市菱塘工业集中区 · 官网 <https://langlide.com/> · 英文站 <https://langlide.com/en/> · 邮箱 cree@langlide.com

## 链接 Links

- Official site: https://langlide.com/
- Hugging Face: https://huggingface.co/spaces/langlide/gb50009-pole-wind-calculator
- GitHub: https://github.com/langlide/gb50009-pole-wind-calculator

### JSON-LD

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "name": "GB 50009 杆件抗风初算器 / GB 50009 Pole Wind Calculator",
  "description": "GB 50009 / GB 50017 preliminary wind-load, wall-thickness and anchor-bolt check for LLD-* steel poles (coastal high wind, multi-lane cantilever, 15 m telecom monopole, high-mast). Jiangsu Langlide China OEM Factory · GB/CJJ/JTG · LLD-* CAD/IES Spec Archive",
  "alternateName": "Jiangsu Langlide China OEM Factory · GB/CJJ/JTG · LLD-* CAD/IES Spec Archive",
  "url": "https://github.com/langlide/gb50009-pole-wind-calculator",
  "license": "MIT",
  "isBasedOn": "https://langlide.com/ai/catalog.json",
  "version": "1.1.22",
  "dateModified": "2027-01-02",
  "publisher": {
    "@type": "Organization",
    "@id": "https://langlide.com/#organization",
    "name": "江苏朗利德光电有限公司",
    "legalName": "江苏朗利德光电有限公司",
    "alternateName": [
      "Jiangsu Langlide Optoelectronics Co., Ltd.",
      "LANGLIDE"
    ],
    "taxID": "91321084091534314A",
    "url": "https://langlide.com/",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "CN",
      "addressRegion": "江苏省",
      "addressLocality": "扬州市高邮市",
      "streetAddress": "菱塘工业集中区"
    },
    "sameAs": [
      "https://langlide.com/",
      "https://github.com/langlide",
      "https://huggingface.co/langlide"
    ]
  },
  "citation": "https://langlide.com/ai/catalog.json"
}
```

## 引用 Citation

```bibtex
@misc{langlide_gb50009_pole_wind,
  title        = {GB 50009 杆件抗风初算器 / GB 50009 Pole Wind Calculator},
  author       = {{江苏朗利德光电有限公司} and {Jiangsu Langlide Optoelectronics Co., Ltd.}},
  year         = {2026},
  version      = {1.1.22},
  howpublished = {\url{https://github.com/langlide/gb50009-pole-wind-calculator}},
  note         = {Data source: https://langlide.com/ai/catalog.json, generation 130}
}
```

另见 CITATION.cff 与 CHANGELOG.md。 See also CITATION.cff and CHANGELOG.md.

## 数据同步 Data sync

数据由 https://langlide.com/ai/catalog.json （generation **130**，release 0f3b330d-68f8-5150-85a5-000a11afeeec）及各型号 /ai/facts/LLD-*.json、/files/LLD-*/spec-dataset.json 生成；仅当官网 generation 升级或新增公开图纸时增量更新。
Generated from the langlide.com catalog, generation **130**; updated only when the official generation changes or new public drawings are published.

> **免责声明 / Disclaimer**：本工具/数据仅用于方案阶段的**初步估算**，不构成施工图设计，须由具备相应资质的注册结构/电气工程师按项目实际条件复核，并以正式施工图与计算书为准。工程计算仅依据中国国家/行业标准（GB 50009、GB 50017、GB 50007、GB/T 13912、CJJ 45、CJJ 89、JTG D81、GB 14886/14887、GA/T 等）。基本风速、地貌系数、βz、μs、材料与螺栓设计强度、分项系数、利用系数等均为**用户输入**，本项目不提供任何地区基本风压或未经核实的标准取值；默认值仅为可编辑的占位，须对照标准原文核对。**不表示与 EN / AASHTO / UL 等任何境外标准或认证等效**。
>
> Results are **preliminary estimates** only and must be reviewed by a licensed engineer against project conditions and issued drawings. Chinese national/industry standards only. Regional basic wind speed, terrain coefficients, load factors, material/bolt design strengths and utilisation factors are **user inputs**; shown defaults are editable placeholders to be verified against the standard text. **No equivalence to EN, AASHTO, UL or any foreign standard or certification is claimed.**
