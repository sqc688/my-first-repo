
"use strict";

let FileWrite = require('./FileWrite.js')
let SetMode = require('./SetMode.js')
let FileRemove = require('./FileRemove.js')
let FileOpen = require('./FileOpen.js')
let CommandBool = require('./CommandBool.js')
let LogRequestEnd = require('./LogRequestEnd.js')
let FileRename = require('./FileRename.js')
let CommandInt = require('./CommandInt.js')
let FileClose = require('./FileClose.js')
let FileList = require('./FileList.js')
let FileRemoveDir = require('./FileRemoveDir.js')
let CommandLong = require('./CommandLong.js')
let SetMavFrame = require('./SetMavFrame.js')
let ParamPull = require('./ParamPull.js')
let ParamGet = require('./ParamGet.js')
let WaypointClear = require('./WaypointClear.js')
let WaypointSetCurrent = require('./WaypointSetCurrent.js')
let ParamSet = require('./ParamSet.js')
let LogRequestList = require('./LogRequestList.js')
let MessageInterval = require('./MessageInterval.js')
let CommandAck = require('./CommandAck.js')
let CommandTOL = require('./CommandTOL.js')
let CommandHome = require('./CommandHome.js')
let CommandVtolTransition = require('./CommandVtolTransition.js')
let StreamRate = require('./StreamRate.js')
let LogRequestData = require('./LogRequestData.js')
let FileMakeDir = require('./FileMakeDir.js')
let FileTruncate = require('./FileTruncate.js')
let MountConfigure = require('./MountConfigure.js')
let WaypointPush = require('./WaypointPush.js')
let ParamPush = require('./ParamPush.js')
let VehicleInfoGet = require('./VehicleInfoGet.js')
let CommandTriggerInterval = require('./CommandTriggerInterval.js')
let FileChecksum = require('./FileChecksum.js')
let FileRead = require('./FileRead.js')
let WaypointPull = require('./WaypointPull.js')
let CommandTriggerControl = require('./CommandTriggerControl.js')

module.exports = {
  FileWrite: FileWrite,
  SetMode: SetMode,
  FileRemove: FileRemove,
  FileOpen: FileOpen,
  CommandBool: CommandBool,
  LogRequestEnd: LogRequestEnd,
  FileRename: FileRename,
  CommandInt: CommandInt,
  FileClose: FileClose,
  FileList: FileList,
  FileRemoveDir: FileRemoveDir,
  CommandLong: CommandLong,
  SetMavFrame: SetMavFrame,
  ParamPull: ParamPull,
  ParamGet: ParamGet,
  WaypointClear: WaypointClear,
  WaypointSetCurrent: WaypointSetCurrent,
  ParamSet: ParamSet,
  LogRequestList: LogRequestList,
  MessageInterval: MessageInterval,
  CommandAck: CommandAck,
  CommandTOL: CommandTOL,
  CommandHome: CommandHome,
  CommandVtolTransition: CommandVtolTransition,
  StreamRate: StreamRate,
  LogRequestData: LogRequestData,
  FileMakeDir: FileMakeDir,
  FileTruncate: FileTruncate,
  MountConfigure: MountConfigure,
  WaypointPush: WaypointPush,
  ParamPush: ParamPush,
  VehicleInfoGet: VehicleInfoGet,
  CommandTriggerInterval: CommandTriggerInterval,
  FileChecksum: FileChecksum,
  FileRead: FileRead,
  WaypointPull: WaypointPull,
  CommandTriggerControl: CommandTriggerControl,
};
