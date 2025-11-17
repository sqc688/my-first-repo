
"use strict";

let GlobalPositionTarget = require('./GlobalPositionTarget.js');
let ParamValue = require('./ParamValue.js');
let RTCM = require('./RTCM.js');
let TerrainReport = require('./TerrainReport.js');
let WaypointList = require('./WaypointList.js');
let FileEntry = require('./FileEntry.js');
let HilActuatorControls = require('./HilActuatorControls.js');
let DebugValue = require('./DebugValue.js');
let HilStateQuaternion = require('./HilStateQuaternion.js');
let ESCInfoItem = require('./ESCInfoItem.js');
let StatusText = require('./StatusText.js');
let GPSRAW = require('./GPSRAW.js');
let ESCStatus = require('./ESCStatus.js');
let ESCStatusItem = require('./ESCStatusItem.js');
let Tunnel = require('./Tunnel.js');
let OnboardComputerStatus = require('./OnboardComputerStatus.js');
let TimesyncStatus = require('./TimesyncStatus.js');
let GPSRTK = require('./GPSRTK.js');
let ESCInfo = require('./ESCInfo.js');
let HilGPS = require('./HilGPS.js');
let ManualControl = require('./ManualControl.js');
let Altitude = require('./Altitude.js');
let SysStatus = require('./SysStatus.js');
let ESCTelemetry = require('./ESCTelemetry.js');
let CompanionProcessStatus = require('./CompanionProcessStatus.js');
let LogData = require('./LogData.js');
let VehicleInfo = require('./VehicleInfo.js');
let ExtendedState = require('./ExtendedState.js');
let GPSINPUT = require('./GPSINPUT.js');
let NavControllerOutput = require('./NavControllerOutput.js');
let HomePosition = require('./HomePosition.js');
let LandingTarget = require('./LandingTarget.js');
let PlayTuneV2 = require('./PlayTuneV2.js');
let RCIn = require('./RCIn.js');
let VFR_HUD = require('./VFR_HUD.js');
let RadioStatus = require('./RadioStatus.js');
let Vibration = require('./Vibration.js');
let RTKBaseline = require('./RTKBaseline.js');
let ActuatorControl = require('./ActuatorControl.js');
let ESCTelemetryItem = require('./ESCTelemetryItem.js');
let MagnetometerReporter = require('./MagnetometerReporter.js');
let BatteryStatus = require('./BatteryStatus.js');
let AttitudeTarget = require('./AttitudeTarget.js');
let State = require('./State.js');
let MountControl = require('./MountControl.js');
let Trajectory = require('./Trajectory.js');
let Thrust = require('./Thrust.js');
let CamIMUStamp = require('./CamIMUStamp.js');
let LogEntry = require('./LogEntry.js');
let PositionTarget = require('./PositionTarget.js');
let HilControls = require('./HilControls.js');
let Param = require('./Param.js');
let HilSensor = require('./HilSensor.js');
let EstimatorStatus = require('./EstimatorStatus.js');
let Mavlink = require('./Mavlink.js');
let WheelOdomStamped = require('./WheelOdomStamped.js');
let OverrideRCIn = require('./OverrideRCIn.js');
let CommandCode = require('./CommandCode.js');
let Waypoint = require('./Waypoint.js');
let CameraImageCaptured = require('./CameraImageCaptured.js');
let CellularStatus = require('./CellularStatus.js');
let ADSBVehicle = require('./ADSBVehicle.js');
let RCOut = require('./RCOut.js');
let WaypointReached = require('./WaypointReached.js');
let OpticalFlowRad = require('./OpticalFlowRad.js');

module.exports = {
  GlobalPositionTarget: GlobalPositionTarget,
  ParamValue: ParamValue,
  RTCM: RTCM,
  TerrainReport: TerrainReport,
  WaypointList: WaypointList,
  FileEntry: FileEntry,
  HilActuatorControls: HilActuatorControls,
  DebugValue: DebugValue,
  HilStateQuaternion: HilStateQuaternion,
  ESCInfoItem: ESCInfoItem,
  StatusText: StatusText,
  GPSRAW: GPSRAW,
  ESCStatus: ESCStatus,
  ESCStatusItem: ESCStatusItem,
  Tunnel: Tunnel,
  OnboardComputerStatus: OnboardComputerStatus,
  TimesyncStatus: TimesyncStatus,
  GPSRTK: GPSRTK,
  ESCInfo: ESCInfo,
  HilGPS: HilGPS,
  ManualControl: ManualControl,
  Altitude: Altitude,
  SysStatus: SysStatus,
  ESCTelemetry: ESCTelemetry,
  CompanionProcessStatus: CompanionProcessStatus,
  LogData: LogData,
  VehicleInfo: VehicleInfo,
  ExtendedState: ExtendedState,
  GPSINPUT: GPSINPUT,
  NavControllerOutput: NavControllerOutput,
  HomePosition: HomePosition,
  LandingTarget: LandingTarget,
  PlayTuneV2: PlayTuneV2,
  RCIn: RCIn,
  VFR_HUD: VFR_HUD,
  RadioStatus: RadioStatus,
  Vibration: Vibration,
  RTKBaseline: RTKBaseline,
  ActuatorControl: ActuatorControl,
  ESCTelemetryItem: ESCTelemetryItem,
  MagnetometerReporter: MagnetometerReporter,
  BatteryStatus: BatteryStatus,
  AttitudeTarget: AttitudeTarget,
  State: State,
  MountControl: MountControl,
  Trajectory: Trajectory,
  Thrust: Thrust,
  CamIMUStamp: CamIMUStamp,
  LogEntry: LogEntry,
  PositionTarget: PositionTarget,
  HilControls: HilControls,
  Param: Param,
  HilSensor: HilSensor,
  EstimatorStatus: EstimatorStatus,
  Mavlink: Mavlink,
  WheelOdomStamped: WheelOdomStamped,
  OverrideRCIn: OverrideRCIn,
  CommandCode: CommandCode,
  Waypoint: Waypoint,
  CameraImageCaptured: CameraImageCaptured,
  CellularStatus: CellularStatus,
  ADSBVehicle: ADSBVehicle,
  RCOut: RCOut,
  WaypointReached: WaypointReached,
  OpticalFlowRad: OpticalFlowRad,
};
