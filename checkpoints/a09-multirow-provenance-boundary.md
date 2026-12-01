# A09 checkpoint — multirow physical provenance is now indispensable

**Status: PROVED search-space reduction.**

A08.18 constructs (n^2/2) abstract rows of size two, all sharing one exact difference (T).  This model has exact multiplicity one and satisfies the current pairwise mutual-Sidon/Hilbert bounds, but its normalized zero mode is constant-size:
[
W(T)=1/4,qquad sum_{t
e0}W(t)^2ge1/8.
]
Therefore no theorem using only row sizes plus pairwise additive/spectral data can close the endpoint.

Generic family BSG and Croot--Sisask also cannot help: they merely recover the common difference (T), which is genuine structure rather than a contradiction.

By contrast, A08.17--19's actual critical-height cubic family has
[
sum_{t
e0}W_p(t)^2=0.2950181985,n^{-2}
]
in the complete (p=10007,n=352) scan.  Its polynomial architecture permits only one synchronous nonzero level up to sign; all other carries have bounded row support.

Hence the next external theorem must see the polynomial provenance
[
t=P(x_1)-P(y_1)-P(x_2)+P(y_2),
quad
P(x_1)-P(y_1)equiv P(x_2)-P(y_2)pmod p
]
across many rows.

**Next:** audit higher-dimensional Elekes--Szabó / Cartesian-product incidence / determinant-method rigidity for the aggregate support statistic
[
sum_tR_p(t)^2=sum_{G,H}|D_Gcap D_H|.
]
