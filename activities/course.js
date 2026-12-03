const links = [...document.querySelectorAll('.activities a')];
const selected = links.find(link => link.search === location.search) || links[0];
selected.setAttribute('aria-current', 'page');
document.querySelector('#current').textContent = selected.textContent;
const absolute = path => new URL(path, location.href).href;
new H5PStandalone.H5P(document.querySelector('#exercise'), {
  h5pJsonPath: absolute('./' + selected.dataset.id),
  librariesPath: absolute('../libraries'),
  frameJs: absolute('../player/frame.bundle.js'),
  frameCss: absolute('../player/styles/h5p.css'),
  fullScreen: true
}).catch(() => { document.querySelector('#exercise').textContent = 'The activity could not load. Refresh this page to try again.'; });
