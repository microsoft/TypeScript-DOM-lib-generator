// Regression test for #2612: the RTCRtpScriptTransformer type parameter should
// thread through to its readable/writable streams.

declare const videoTransformer: RTCRtpScriptTransformer<RTCEncodedVideoFrame>;

const videoReadable: ReadableStream<RTCEncodedVideoFrame> = videoTransformer.readable;
const videoWritable: WritableStream<RTCEncodedVideoFrame> = videoTransformer.writable;
void videoReadable;
void videoWritable;

// A bare reference keeps working via the default type argument (non-breaking).
declare const defaultTransformer: RTCRtpScriptTransformer;
const defaultReadable: ReadableStream<RTCEncodedAudioFrame | RTCEncodedVideoFrame> =
  defaultTransformer.readable;
void defaultReadable;
