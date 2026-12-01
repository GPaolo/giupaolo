const destination = new URL('../', document.currentScript.src);
destination.search = location.search;
destination.hash = location.hash;
location.replace(destination);
