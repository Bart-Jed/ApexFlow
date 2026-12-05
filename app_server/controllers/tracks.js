/* GET 'saved' array */
const saved = [
  { name: 'Mondello Park', date: 'N/A', price: '€250', image: '/images/mondello.jpg'}, 
  {name: 'Tipperary Raceway', date: 'N/A', price: 'N/A', image: '/images/mondello.jpg'} 
];

/* GET 'home' page */
const homelist = function (req, res) {
  res.render('tracks-list', { title: 'Home', saved });
};

/* GET 'Track info' page */
const trackInfo = async function(req, res, next) {
  try {
    const url = `${req.protocol}://${req.get('host')}/api/trackdays/${req.params.id}`;
    const apiRes = await fetch(url);

    if (!apiRes.ok) {
      const err = new Error('Trackday not found');
      err.status = apiRes.status === 400 ? 404 : apiRes.status;
      return next(err);
    }

    const body = await apiRes.json();
    const track = body.data;

    res.render('tracks-info', {
      title: track.trackName,
      track,
      date: new Date(track.date).toLocaleDateString('en-IE', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
      }),
      price: `€${track.price}`
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  homelist,
  trackInfo
};
