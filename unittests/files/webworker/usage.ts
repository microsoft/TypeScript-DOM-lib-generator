declare const event: RTCTransformEvent;

event.transformer.readable.pipeThrough(
  new TransformStream({
    transform(frame, controller) {
      if (frame.type === "key") {
        controller.enqueue(frame);
      }
    },
  }),
);

const audioTransformer: RTCRtpScriptTransformer<RTCEncodedAudioFrame> =
  event.transformer;
audioTransformer.readable.pipeThrough(
  new TransformStream({
    transform(frame) {
      // @ts-expect-error audio frames have no type
      frame.type;
    },
  }),
);

const videoTransformer: RTCRtpScriptTransformer<RTCEncodedVideoFrame> =
  event.transformer;
declare const audioFrame: RTCEncodedAudioFrame;
// @ts-expect-error a video transformer only takes video frames
videoTransformer.writable.getWriter().write(audioFrame);
