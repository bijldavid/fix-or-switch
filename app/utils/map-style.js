export function applyMapStyle(map, labels) {
    const sources = labels === 'streets' ? ['place', 'transportation_name', 'water_name']
        : labels === 'places' ? ['place'] : []
    map.setStyle('https://tiles.openfreemap.org/styles/positron', {
        transformStyle: (_, style) => ({
            ...style,
            layers: style.layers
                .filter(layer => layer.type !== 'symbol'
                    || (sources.includes(layer['source-layer']) && !layer.layout?.['icon-image']))
                .map(layer => {
                    if (layer.type === 'fill' && layer['source-layer'] === 'water') {
                        return { ...layer, paint: { ...layer.paint, 'fill-color': '#b5dce9' } }
                    }
                    if (layer.type === 'symbol' && layer.layout?.['text-field']) {
                        const names = ['coalesce', ['get', 'name:nl'], ['get', 'name']]
                        const layout = { ...layer.layout, 'text-field': names }
                        // Keep street names legible within the small detail map.
                        if (layer['source-layer'] === 'transportation_name') {
                            layout['symbol-spacing'] = 140
                            layout['text-size'] = 11
                        }
                        return { ...layer, layout }
                    }
                    return layer
                }),
        }),
    })
}
