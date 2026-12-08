# A two-shore gauge price for the deep actual recut ratio

**Unrestricted scalar eighth moment OPEN.** In [the early adaptive recut price](https://github.com/Su-long-ai/math/blob/17441d4aaeb1f42c8d6d2e1a332afb56b18f93bc/notes/support-adaptive-recut-ratio-cone-and-wild-price.md) the deep wild forecast was given after one complete physical \(t\)-row but not the opposite row. We now allow an arbitrary second unary gauge of the *entire* actual opposite row, with no small range assumption. This still prices exact separated fits on the true weighted stock. It does not show that the hypothesized positive excess obeys such a fit or that a sum of arbitrary rank-one functions has this property.

Keep the two genuine \(t\)-preserving physical recuts and the same named old lag prime \(p\). Let \(R_W(F)=\Delta_2(W,F)/\Delta_1(W,F)\) be the exact rational ratio from those recuts, both cofactors p-units as in the earlier note. Fix a primitive wild character \(\chi\) modulo \(p^h\) per \((p,t)\), with full wild order \(p^{h-1}\), and assume \(p^h>2H^{4k}\) for a fixed \(k\) and \(H=16M^2\). Each actual row and each actual opposite row may be assigned **any** unit-modulus values \(a(W),b(F)\), chosen after seeing the entire data if desired. We count the true positive weight of the exact relation
\[
                         \chi(R_W(F)^2)=a(W)b(F).                    \tag{1}
\]
For a true old bank \(p\asymp P\) the total count of such hits satisfies
\[
                      \ll L P^{1/(2k)} n^{5/4} T^{3/4},              \tag{2}
\]
where \(T\) is the original scalar eighth count. In particular for any fixed excess \(T\ge n^{5+\delta}\), \(P\asymp n^{1+\beta}\), fixed sufficiently large \(k\), and the stated true conductor, this cannot carry a subpower fraction of the excess. Any coupled mask and genuine positive edge weights at most one are admissible. The same argument works more generally if every pair of actual source rows is predicted a menu of \(J\) native **relative** ratios \(R_W/R_{W_0}\) on their common successful targets; replace \(LP^{1/(2k)}\) in (2) by \(L\sqrt J\).

## 1. Literal relative surfaces and their irreducibility in all live ratio fibres

Fix one actual reference source \(W_0\) in a true \((p,t)\) roster. Translate its three native shape coordinates \((x-y,y-u,u-v)\) to the origin, and write the shift to another true source \(W\) as \((C,g,D)\). Put \(A=C+g,\ B=D+g,\ V_0=C+g+D\). Require
\[
                       C D A B g V_0\ne0\bmod p.                    \tag{3}
\]
These are exactly six raw directed gaps across the old four slots, compared with those of \(W_0\). Failure of one comparison costs \(Ln\) actual sources per \(W_0\): for each value choose one involved physical root, read its mate via the native ambient raw injection, then read the exact remaining binary signed score via the original divisor bound. A zero remaining pair sum is handled separately by first reading the prescribed nonzero sum of the other pair, also costing at most \(Ln\). An additional duplicate same native shape is already in this paid set.

Use target coordinates \((x,b,y)\) relative to \(W_0\)'s native shape; let \(z=x+b,\ w=b+y=z+y-x\). The four linear forms \(x,y,z,w\) on the three-dimensional shape plane are distinct. The equation \(R_W(F)/R_{W_0}(F)=\lambda\in\overline{\mathbb F}_p^\times\) is the genuine surface
\[
 \Phi_{W,\lambda}=xy(z-A)(w-B)-\lambda(x-C)(y-D)zw=0.                 \tag{4}
\]
Indeed the two numerator factors of the relative ratio are the second recut cofactor at center \(W\) and the first at center \(W_0\), and conversely for the denominator. All ratios are taken only on the original live cells. Equation (4) is absolutely irreducible for **every** \(\lambda\ne0\) when (3) holds (in sufficiently large characteristic).

**Case \(\lambda\ne1\).** The degree-four top form is \((1-\lambda)xyzw\), with simple distinct factors. The restrictions to \(x=0,y=0,z=0,w=0\) are respectively
\[
  \lambda C(y-D)zw,\quad
  \lambda D(x-C)zw,\quad
  -Axy(w-B),\quad -Bxy(z-A).
\]
Each is a nonzero cubic, with the other three forms interpreted on the given plane.

There is no linear factor. Its top form would have to be proportional to \(x,y,z\) or \(w\), so it would be one of those forms minus a constant. A plane \(x=c_0\) with \(c_0\ne0\) cannot be contained, by further restricting to \(z=0\) in the displayed identity; \(x=0\) itself is not contained. Likewise for \(y\); use \(x=0\) to handle the planes \(z=c_0,w=c_0\) and the displayed restrictions for \(z=w=0\) individually.

A remaining factorization would split into two quadratics with top forms partitioning \(\{x,y,z,w\}\). Take the quadratic factor that contains \(x\) in its top form and normalize this top form.
* If its top form is \(xy\), restricting to \(x=0\) makes this factor linear with leading form proportional to \(y\), since the other factor's top \(zw\) remains quadratic. Thus it has no linear \(z\)-term and is a polynomial in \(x,y\) alone. It must divide the \(z\)-constant term of (4), namely \(-Axy(y-x-B)\). A quadratic factor would then itself factor into linear factors, already impossible.
* If its top form is \(xz\), the restriction to \(x=0\) and the other factor's surviving top \(yw\) force this factor to restrict to \(\gamma z\) with \(\gamma\ne0\). So it reads \(xz+\alpha x+\gamma z\). On \(z=0\) the other factor's top \(y(y-x)\) survives and the full restriction has degree three, forcing \(\alpha\ne0\). But on \(y=0\) this first factor, of top \(xz\), must be exactly \((x-C)z\), by the explicitly listed linear restrictions there (the other possible linear factor \(w=z-x\) has different top direction). This forces \(\alpha=0\), contradiction.
* If its top form is \(xw\), apply the preceding argument with \(w\) in place of \(z\). At \(x=0\) the remaining top \(yz\) forces a linear \(\gamma w\), so it is \(xw+\alpha x+\gamma w\); at \(w=0\) the full restriction has degree three forcing \(\alpha\ne0\). At \(y=0\) the required restriction is \((x-C)w\), contradiction.

**Case \(\lambda=1\).** Put \(U=b,V=x+y+b\), so \(zw=xy+UV\) and the shifted version has \(V-V_0,U-g\). The degree-four forms cancel, and the degree-three top form becomes
\[
            -xy(gV+V_0U)+(Cy+Dx)UV .
\]
In the projective plane of shapes, its restrictions to \(x=0,y=0,U=0,V=0\) have roots precisely the three vertices on each respective boundary line, since all of \(C,D,g,V_0\) are units. The four boundary lines are in general position. A line factor cannot be one of these four, and must meet each boundary line at an arrangement vertex; it can only join two opposite vertices of this complete quadrilateral. The three candidates are \(x+y=0,\ x+U=0,\ y+U=0\). On the first the restricted form is \((g+V_0)Uy^2+(C-D)U^2y\); its identical vanishing would force \(C=D\) and \(g+V_0=0\), hence \(A=C+g=0\), excluded. On the second and third it is respectively \(A\,Uy(y+U)\) and \(B\,Ux(x+U)\), nonzero. Thus the homogeneous cubic itself is absolutely irreducible, so (4) is also absolutely irreducible.

For different allowed \((W,\lambda)\) the surfaces are distinct except for repetitions of the exact same native source shape. Indeed, use the four displayed restrictions of (4) (also valid for \(\lambda=1\)) to read \(D,C,B,A\) in the corresponding planes, up to harmless overall surface scaling. The actual powers of \(z,w,x,y\) in those restrictions are fixed, and the extra linear root is distinct from their lines under (3). These four parameters recover the shifted shape. The scaling is then read on \(z=0\) and \(\lambda\) from \(x=0\). The native shape lifts to at most two actual rows, by the earlier note. Two distinct such irreducible surfaces therefore intersect in a bounded-degree set of dimension at most one.

## 2. Shared targets, adaptive menus and the original normalization

For one \(W_0\), let \(\Gamma(W_0)\) be its true successful targets (under (1), or under an arbitrary subgraph to which relative ratio menus are applied). On a good source \(W\), consider its common actual targets with \(W_0\). Suppose they satisfy a supplied menu of at most \(J\) relative ratio residues for that pair of sources. Relative surfaces (4) now form at most \(JU\) surfaces, where \(U\) is the true \((p,t)\) roster size. Pairwise intersections of distinct surfaces contain \(O(n)\) actual targets by [the true shape-curve receiver, §1](https://github.com/Su-long-ai/math/blob/17441d4aaeb1f42c8d6d2e1a332afb56b18f93bc/notes/support-adaptive-recut-ratio-cone-and-wild-price.md#1-a-true-receiver-for-a-native-raw-shape-curve). Apply Cauchy on the at most \(U\) actual common targets and restore the shape multiplicity two. This bounds their incidence count, summed over \(W\), by \(O(J\sqrt n\,U^{3/2}+U)\). Add at most \(LnU\) from (3)'s exceptional sources for this \(W_0\). Under \(U\ge n\), these contributions are \(\ll LJ\sqrt n\,U^{3/2}\), and under \(U<n\) the trivial two-shore graph bound suffices for the conclusion below.

Let \(\mathcal E\) be the count of original hits in this fixed old block. Sum the common-target estimate over \(W_0\) and apply Cauchy, retaining actual target vertices:
\[
       \mathcal E^2 \ \le\ U\sum_F \deg(F)^2
       = U\sum_{W,W_0}|\Gamma(W)\cap\Gamma(W_0)|
       \ll L J\sqrt n\,U^{7/2}.
\]
Consequently this fixed block costs \(\ll L\sqrt J\,n^{1/4} U^{7/4}\). As each true nonzero \(t\) attaches only \(L\) p names, \(\sum U\le Ln^4,\ \sum U^2\le LT\). Hölder now costs \(\sum U^{7/4}\le Ln T^{3/4}\). This proves the asserted relative-menu global bound. All steps count actual original edges rather than new labels or artificial kernel data. Positivity of original weights lets them be dominated by these unit counts; no factoring of an arbitrary coupled mask is assumed.

For (1), two edges sharing the same actual target \(F\) cancel its arbitrary fitted gauge:
\[
        \chi\!\left((R_W(F)/R_{W_0}(F))^2\right)=a(W)/a(W_0).
\]
Each exact rational relative ratio has height \(\le H^2\). The deep rational Teichmüller-coset argument of [the early wild price, §3](https://github.com/Su-long-ai/math/blob/17441d4aaeb1f42c8d6d2e1a332afb56b18f93bc/notes/support-adaptive-recut-ratio-cone-and-wild-price.md#3-deep-primitive-wild-cofactor-forecasts), applied with this doubled height exponent, gives at most \(J=Lp^{1/k}\) possible native relative ratios, even if the two gauge values were chosen after seeing every edge. Use this in the foregoing bound to obtain (2). The *relative* product injection requires \(p^h>2H^{4k}\), not the earlier single-ratio \(2H^{2k}\). This pays exact rank-one fits, or a union of a bounded list of such fits with the corresponding multiplicity factor; it is not a numerical small-rank approximation theorem. Nor does the proof show that the unexplained stock fits a short menu.

[Integer regression](../experiments/check_support_relative_recut_two_shore_wild.js) uses the actual \(p=101,t=11312\) row set of size 84 on 39 positive roots. It checks 436,000 nonzero relative native chart instances over 6,160 good ordered reference pairs. It explicitly calibrates separate gauges using one true reference row and one true target at conductor \(101^{32}\); 100 of 1,458 tested actual fitting edges hit, not a substituted conditional kernel. The degree and incidence proofs, not these finite counts, establish the general claim.
