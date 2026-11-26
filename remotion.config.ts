import { Config } from "@remotion/cli/config";

if (!process.env.AUDIO_SEUL) Config.setVideoImageFormat("jpeg");
if (!process.env.AUDIO_SEUL) Config.setJpegQuality(92);
if (!process.env.AUDIO_SEUL) Config.setCodec("h264");
if (!process.env.AUDIO_SEUL) Config.setCrf(18);
Config.setConcurrency(4);
Config.setChromiumOpenGlRenderer("swangle");
