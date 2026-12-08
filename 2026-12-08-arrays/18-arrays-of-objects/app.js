comments = [
    {
        username: 'felix',
        comment: 'what a nice photo',
        date: '2026-12-12',
        stars: 5
    },
    {
        username: 'artem',
        comment: 'what an ugly photo',
        date: '2026-12-13',
        stars: 3
    },
    {
        username: 'shahar',
        comment: 'what an average photo',
        date: '2026-12-14',
        stars: 4
    }
]

sum = 0
for (comment of comments) {
    sum += comment.stars
}
console.log(`average stars for this photo is ${sum / comments.length}`)
