/* Radiuzz Streams */
! function(t) {
    t.fn.extend({
        rdzz_stream: function(e) {
            function a(e, a) {
                var i = e.feed;
                if (!i) return !1;
                var n = "";
                n += "<ul>";
                for (var r = 0; r < i.entries.length; r++) {
                    var s = i.entries[r],
                        c = s.content;
                    n += "<li>" + c + "</li>"
                }
                n += "</ul>", t(a).html(n), t(a).find("li").each(function() {
                    pin_img_src = t(this).find("img").attr("src"), pin_url = "http://www.pinterest.com" + t(this).find("a").attr("href"), pin_desc = t(this).find("p:nth-child(2)").html(), pin_desc = pin_desc.replace("'", "`"), t(this).empty(), t(this).append("<a target='_blank' href='" + pin_url + "' title='" + pin_desc + "'><img src='" + pin_img_src + "' alt=''></a>"), t(this).find("img").width(), t(this).find("img").height()
                })
            }
            var i = {
                    username: "envato",
                    limit: 10,
                    social_network: "dribbble"
                },
                e = t.extend(i, e);
            return this.each(function() {
                var i = e,
                    n = t(this);
                if ("dribbble" == i.social_network && (n.append("<ul></ul>"), t.getJSON("https://api.dribbble.com/v1/users/" + i.username + "/shots?access_token=1c73ffb7859f2c1c37450789dce2369af5caa9e18c3df1fa30485cfad79081d8", function(e) {
                        t.each(e, function(e, a) {
                            if (e < i.limit) {
                                var r = a.title;
                                r = r.replace("'", "`");
                                var s = t("<img/>").attr({
                                        src: a.images.teaser,
                                        alt: r
                                    }),
                                    c = t("<a/>").attr({
                                        href: a.html_url,
                                        target: "_blank",
                                        title: r
                                    }),
                                    l = t(c).append(s),
                                    o = t("<li/>").append(l);
                                t("ul", n).append(o)
                            }
                        }), t("li img", n).each(function() {
                            var e = t(this).width(),
                                a = t(this).height();
                            t(this).addClass(a > e ? "portrait" : "landscape")
                        })
                    })), "pinterest" == i.social_network) {
                    var r = "http://pinterest.com/" + i.username + "/feed.rss",
                        s = "http://ajax.googleapis.com/ajax/services/feed/load?v=1.0&callback=?&q=" + encodeURIComponent(r);
                    s += "&num=" + i.limit, s += "&output=json_xml", t.getJSON(s, function(t) {
                        200 == t.responseStatus ? a(t.responseData, n) : console.log("Whoops. Wrong Pinterest Username.")
                    })
                }
                if ("flickr" == i.social_network && (n.append("<ul></ul>"), t.getJSON("https://api.flickr.com/services/rest/?method=flickr.people.findByUsername&username=" + i.username + "&format=json&api_key=85145f20ba1864d8ff559a3971a0a033&jsoncallback=?", function() {
                        var e = i.username;
                        t.getJSON("https://api.flickr.com/services/rest/?method=flickr.photos.search&user_id=" + e + "&format=json&api_key=85145f20ba1864d8ff559a3971a0a033&per_page=" + i.limit + "&page=1&extras=url_sq&jsoncallback=?", function(e) {
                            t.each(e.photos.photo, function(e, a) {
                                var i = a.owner,
                                    r = a.title,
                                    s = a.url_sq,
                                    c = a.id,
                                    l = "http://www.flickr.com/photos/" + i + "/" + c,
                                    o = t("<img/>").attr({
                                        src: s,
                                        alt: r
                                    }),
                                    p = t("<a/>").attr({
                                        href: l,
                                        target: "_blank",
                                        title: r
                                    }),
                                    f = t(p).append(o),
                                    d = t("<li/>").append(f);
                                t("ul", n).append(d)
                            })
                        })
                    })), "instagram" == i.social_network) {
                    n.append("<ul></ul>");
                    var c = "1024641492.18869b6.ad837e373be44c3fb5dce9e27e0954d8";
                    r = "https://api.instagram.com/v1/users/search?q=" + i.username + "&access_token=" + c + "&count=1&callback=?", t.getJSON(r, function(e) {
                        t.each(e.data, function(e, a) {
                            var s = a.username;
                            if (s == i.username) {
                                var l = a.id;
                                "" != l && (r = "https://api.instagram.com/v1/users/" + l + "/media/recent/?access_token=" + c + "&count=" + i.limit + "&callback=?", t.getJSON(r, function(e) {
                                    t.each(e.data, function(e, a) {
                                        var i = a.images.thumbnail.url,
                                            r = a.link,
                                            s = "";
                                        null != a.caption && (s = a.caption.text);
                                        var c = t("<img/>").attr({
                                                src: i,
                                                alt: s
                                            }),
                                            l = t("<a/>").attr({
                                                href: r,
                                                target: "_blank",
                                                title: s
                                            }),
                                            o = t(l).append(c),
                                            p = t("<li/>").append(o);
                                        t("ul", n).append(p)
                                    })
                                }))
                            }
                        })
                    })
                }
            })
        }
    })
}(jQuery);