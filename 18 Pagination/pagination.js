const pagination = {
    pageSize: 20,
    skip: 0,
    total: null,
    page: 0,

    next() {
        if (this.total !== null && this.skip + this.pageSize >= this.total) return;

        this.skip += this.pageSize;
        this.page++;
    },
    prev() {
        if (this.page <= 0) return;

        this.skip -= this.pageSize;
        this.page--;
    }
}
