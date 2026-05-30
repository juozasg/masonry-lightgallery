export function linesToSections(lines, baseImageUrl = 'gallery/tr/tr-', baseThumbnailUrl = 'gallery/tr-sm/tr-sm-') {
    const sections = []
    for (let i = 0; i < lines.length; i += 2) {
        const section = {};
        const titleLine = lines[i].trim();
        section.description = lines[i + 1].trim();
        section.title = titleLine.trim();
        const id = parseInt(titleLine.split('. ')[0].trim());
        // format with 3 zero padding
        section.id = id.toString().padStart(3, '0');
        section.imageUrl = `${baseImageUrl}${section.id}.jpg`;
        section.imageThumbnailUrl = `${baseThumbnailUrl}${section.id}.jpg`;

        sections.push(section);
    }

    return sections;
}

export function initMasonryLightGallery(imageGridContainer, sections) {
    // create grid items
    sections.forEach(section => {
        const gridItem = document.createElement('div');
        gridItem.classList.add('grid-item');
        const link = document.createElement('a');
        link.href = section.imageUrl;
        const img = document.createElement('img');
        img.src = section.imageThumbnailUrl;
        // img.alt = section.title;
        const caption = `<div class='caption' id='caption-${section.id}'>${section.title}<br/><b>${section.description}</b></div>`;
        link.setAttribute('data-sub-html', caption);
        link.appendChild(img);
        gridItem.appendChild(link);
        imageGridContainer.appendChild(gridItem);
    });


    const msnry = new Masonry(imageGridContainer, {
        // options
        itemSelector: '.grid-item',
        columnWidth: 360,
        gutter: 12,
        fitWidth: true,
        horizontalOrder: true,

    });

    // layout Masonry after each image loads
    $(imageGridContainer).imagesLoaded().progress(function () {
        msnry.layout();
    });

    lightGallery(imageGridContainer, {
        plugins: [lgZoom],
        speed: 0,
        selector: '.grid-item a',
        allowMediaOverlap: false,
        mobileSettings: { controls: false, showCloseIcon: true, download: false, }
    });
}