// One address for the site: http:// redirect to https://physixlab.app, so search engines don't see copies of it.
// Everything else is the static files. Local dev (localhost) is left alone.
const HOST = 'physixlab.app';

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const ours = url.hostname === HOST;
    if (ours && url.protocol === 'http:') {
      return Response.redirect(`https://${HOST}${url.pathname}${url.search}`, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
