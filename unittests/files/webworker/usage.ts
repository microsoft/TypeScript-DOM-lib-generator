declare const event: RTCTransformEvent;

event.transformer.readable.pipeThrough(
  new TransformStream({
    transform(frame, controller) {
      // @ts-expect-error audio frames have no type
      frame.type;
      if (frame instanceof RTCEncodedVideoFrame && frame.type === "key") {
        controller.enqueue(frame);
      }
    },
  }),
);

const audioTransformer =
  event.transformer as RTCRtpScriptTransformer<RTCEncodedAudioFrame>;
audioTransformer.readable.pipeThrough(
  new TransformStream({
    transform(frame) {
      // @ts-expect-error audio frames have no type
      frame.type;
    },
  }),
);

const videoTransformer =
  event.transformer as RTCRtpScriptTransformer<RTCEncodedVideoFrame>;
declare const audioFrame: RTCEncodedAudioFrame;
// @ts-expect-error a video transformer only takes video frames
videoTransformer.writable.getWriter().write(audioFrame);
