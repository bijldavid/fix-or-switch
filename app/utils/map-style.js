export function applyMapStyle(map, { placeLabels = false } = {}) {
    map.setStyle('https://tiles.openfreemap.org/styles/positron', {
        transformStyle: (_, style) => ({
            ...style,
            layers: style.layers
                .filter(layer => layer.type !== 'symbol' || (placeLabels && layer['source-layer'] === 'place'))
                .map(layer => {
                    if (layer.type === 'fill' && layer['source-layer'] === 'water') {
                        return { ...layer, paint: { ...layer.paint, 'fill-color': '#b5dce9' } }
                    }
                    if (layer.type === 'symbol' && layer.layout?.['text-field']) {
                        const names = ['coalesce', ['get', 'name:nl'], ['get', 'name']]
                        return { ...layer, layout: { ...layer.layout, 'text-field': names } }
                    }
                    return layer
                }),
        }),
    })
}
