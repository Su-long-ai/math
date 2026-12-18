# Real determinant windows and the large-determinant edge

18 December 2026 UTC. **Two positive subregions of the real four-root count. Neither subregion is forced by the cross-coprime reduction.** In particular this does not pay arbitrary large determinants or the remaining S01 main term.

Freeze \(y\le C(\log H)^{3/2}\), with \(C\) fixed. All roots below are actual positive \(y\)-smooth integers at most \(H\), and can belong to any subset of the genuine stock. Write their equation as
\[
 k=x-x'=y-y',\qquad h=x-y=x'-y',\qquad
 \Delta=x y'-x'y=-kh.
\]
Keep \(hk\ne0\). The strict [cross-coprime words](polylog-friable-energy-cross-coprime-reduction.md) in particular have \(h\ne0\): if \(h=0\), the cross condition forces all four roots to be \(1\). The bounds here in fact apply without cross-coprimality when both adjacent gaps are nonzero. The two uses of true integer gaps below do not replace either gap by a residue or an independently chosen variable.

## 1. A translated determinant window

Let \(J\) be any preassigned real interval of length \(L\ge1\), and first restrict \(|h|\) to \(D\le |h|\le 2D\), \(1\le D\le H\). The number of words with \(\Delta\in J\) is
\[
             \ll H^{1/3+o(1)}(D+L)^{1/3}.                         \tag{1}
\]
Indeed choose the two real roots \(x,y\) with \(|x-y|\le2D\), at cost \(H^{1/3+o(1)}D^{1/3}\) using the uniform translated short-interval cap on the second root. Once this **actual** \(h\) is fixed, \(k\) lies in the moving interval \(-J/h\), of length \(L/|h|\); hence \(x'=x-k\) belongs to one true translated interval of that length. Its count is at most \(H^{o(1)}(1+L/D)^{1/3}\), and \(y'=y-k\) is determined. Both location and length of the second window depend on the first physical difference. The elementary cap used here follows by putting aside roots below a constant times the window length, and using a genuine smooth divisor larger than the window length but at most \(y\) times it to mark every remaining root; each such divisor marks at most one multiple in the interval.

For \(H^{1/9}\le D\le H^{2/3}\), (1) saves an additional fixed \(H^{-c_0}\), uniformly in the centre of \(J\). Use the genuine close-pair upper bound from [mixed cells, Theorem 1](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution), with \(m=1\) and bin width \(D\). To see its uniformity over all root heights, split into dyads with scale \(V\) and sum their actual bin squares by Cauchy. At \(V\ge DH^{1/100}\), the resolution \(V/D\) is in its fixed interior power range. The dyadic upper is
\[
 H^{o(1)}V^{2/3}(V/D)^{-(1+\rho)/3}
   =H^{o(1)}V^{(1-\rho)/3}D^{(1+\rho)/3}
\]
for a uniform \(\rho>0\) which may be made at most \(1/2\). At \(V<DH^{1/100}\), the trivial dyadic square \(H^{o(1)}(D H^{1/100})^{2/3}\) has fixed slack. A pair at physical distance \(\le2D\) links only boundedly many neighbouring bins in each direction. The resulting pair count is \(H^{1/3-c_0+o(1)}D^{1/3}\). The second, moving-window step is unchanged.

In particular every prescribed translated determinant window of length \(H^{5/4-\epsilon}\) with fixed \(0<\epsilon<1/4\) is strictly below exponent \(3/4\) by (1) and the \(O(\log H)\) gap bins. For an origin interval the threshold improves: some fixed \(\eta>0\) permits
\[
                      |\Delta|\le H^{5/4+\eta}.                    \tag{2}
\]
Take \(0<\eta<\min(1/24,3c_0/2)\), use the smaller of the two real adjacent gaps for the first pair, and allow a bounded relabelling of the actual vertices. This smaller gap is at most \(H^{5/8+\eta/2}\). When it is at most \(H^{1/8}\), just leave the other gap unrestricted and use the elementary exponent \((2+1/8)/3=17/24\). Otherwise the relevant dyads lie in the above compact range for \(D\), and (1) with the fixed saving gives exponent at most \(3/4+\eta/3-c_0\). This improves the elementary \(5/4\) two-gap product threshold in the [primitive envelope](polylog-friable-energy-primitive-envelope.md); it asserts no control of an unrestricted menu of determinant windows.

## 2. The genuinely large determinant at the edge of one fixed interval

Fix a **single preassigned physical interval** \([A,A+W]\), \(W\asymp H\), and require all four roots to lie in it. For \(0<Z\le W^2\), consider
\[
                        |\Delta|\ge W^2/4-Z.                       \tag{3}
\]
Let \(m\) be the least of the four actual roots. For either sign of either gap their unordered multiset is
\[
       \{m,\ m+|h|,\ m+|k|,\ m+|h|+|k|\}.
\]
In particular the span is exactly \(s=|h|+|k|\le W\). With \(d=||h|-|k||\), the exact identity \(4|\Delta|=s^2-d^2\) gives
\[
   W^2-s^2+d^2\le4Z,\qquad W-s\le4Z/W,\qquad d\le2\sqrt Z.
\]
Thus the least and greatest roots lie respectively in the two fixed physical endpoint windows of width \(O(Z/W)\). Both middle roots lie within \(O(\sqrt Z)\) of the **fixed** midpoint \(A+W/2\): the error is at most \(6Z/W+\sqrt Z\), and \(Z/W\le\sqrt Z\). For each choice of least root, greatest root and one true middle root, the other middle root is exactly their extreme sum minus the chosen middle root. The possible assignments of these four values to the original slots contribute only a bounded multiplicity. This also handles coincident middle roots if they are allowed.

The ordinary translated cap in these three real windows proves
\[
         \#\mathcal W_{\rm edge}
         \ll H^{o(1)}(1+Z/W)^{2/3}(1+\sqrt Z)^{1/3}.               \tag{4}
\]
For \(Z=H^\gamma\), \(1\le\gamma<2\), the exponent in (4) is \((5\gamma-4)/6\), strictly below \(3/4\) for \(\gamma<17/10\).

On the original physical dyad, take \([A,A+W]\subseteq[H/2,H]\), \(W\asymp H\), still fixed in advance. Then for some fixed \(\epsilon_1>0\), (3) is paid even for
\[
                         Z=H^{17/10+\epsilon_1}.                  \tag{5}
\]
In fact [the single unit-address theorem](polylog-friable-energy-mixed-cell-ap.md#2-a-single-prescribed-address-beyond-the-square-root-barrier) applies to all three windows with \(m=1\), physical dyad parameter \(V=H/2\), and ambient parameter \(X=H\) in that theorem. Uniformly for \(8/5\le\gamma\le9/5\), their resolution exponents, up to \(o(1)\) from fixed constants, are \(2-\gamma\) for each endpoint and \(1-\gamma/2\) for the middle. All lie in \([1/10,2/5]\) and hence in a compact interval strictly inside \((0,1/(1+3\theta))\), since the theorem's \(\theta=1/3-\epsilon_0<1/3\). For instance allow the wider margins \([9/100,41/100]\). Intersect all three windows with the same original dyad. The theorem then supplies a single fixed saving \(c_1>0\) in each of the three chosen roots, with exponent \((5\gamma-4)/6-3c_1+o(1)\) in place of (4). Choose \(0<\epsilon_1<\min(1/10,18c_1/5)\) strictly. Smaller \(Z\) follow by monotonicity. The use of the mixed-cell theorem includes its genuine short-factor construction; no factor not dividing its physical root is introduced.

In this edge application neither extreme root has to be lower than a fixed fraction of \(H\), and both adjacent gaps are \(\asymp H\). This distinguishes (5) from a low-root or a small-gap payment. The position restriction (3) is decisive: an arbitrary slope, an arbitrary large determinant, or a freely chosen physical window does not imply (3) in a predetermined interval.

A finite integer check tested the signed determinant and edge inequalities on 372,040 actual bounded words (including coincident middle roots). It is a check of the identities, not of the asymptotic bounds.

## 3. Two actual determinant windows, with an optional common modulus

Retain the strict word in the opening notation, here written
as \((u,u',v,v')\), and let
\[
 S=u+v'=u'+v,\quad h=u-v=u'-v',\quad k=u-u'=v-v'\ne0,\quad
 D_+=uv-u'v'=kS,\quad D_-=uv'-u'v=-kh .
\]
In particular
\[
       D_+-D_-=u^2-u'^2,\qquad D_++D_-=v^2-v'^2.              \tag{3}
\]
Use an actual dyad with maximum root \(\asymp U\le H\)
and \(K\le |k|\le2K\). Let \(I_+,I_-\) be fixed real
intervals of lengths \(W_+,W_-\), and restrict
\(D_\pm\in I_\pm\). Write
\[
 J_1=\min\{K,(W_++W_-)/U\},\qquad
 J_2=\min\{U,\min(W_+,W_-)/K\}.
\]
Then the count is
\[
          \ll H^{o(1)} U^{1/3}(1+J_1)^{1/3}(1+J_2)^{1/3}.     \tag{4}
\]
This does not require coprimality. All \(y\)-smooth counts and
subpower factors use the original frozen cutoff at \(H\).

Indeed the two changes of orientation (swapping the witnesses,
or exchanging the shores) let \(u'\) be a true maximum root.
They reflect one or both fixed intervals and preserve the
dyad of \(|k|\); sum only this constant orientation menu.
Choose the real \(u\) first. Equation (3) puts \(u'^2\) in one
translated interval of length \(W_++W_-\). Since \(u'\asymp U\),
taking the positive square root gives a real window of length
\(O((W_++W_-)/U)\), intersected with the \(O(K)\) window from
the actual difference condition. With \(u'\) selected, \(k\)
is fixed. Each determinant is affine in \(v\) with coefficient
\(k\), so the narrower determinant window confines \(v\) to
one interval of length \(O(J_2)\), and \(v'=v-k\) is forced
and still required to be in the actual stock. The centers
of these intervals are allowed to depend on the exposed roots,
not on the root being counted.

For clarity, the uniform real short-interval cap used here
needs no short-interval asymptotic. Any actual smooth \(n\)
above the interval length \(J\ge1\) has an actual divisor
\(d\in[J,yJ]\), by a greedy factorization; each \(d\) gives
at most two multiples in the interval. For roots below \(J\)
count the genuine stock directly. Rankin at exponent \(1/3\)
gives the \(H^{o(1)}(1+J)^{1/3}\) cap: the frozen Euler
product has logarithm \(O(y^{2/3}/\log(2y))=o(\log H)\).
For a shorter real window use the constant capacity. Truly
smaller maximum roots can also be placed in a dyad of \(U\),
using the same \(H^{o(1)}\), not replacing it by \(U^{o(1)}\)
at subpolynomial heights.

In particular at \(U,K\asymp H\), two equal widths
\(H^\gamma\) with \(1\le\gamma\le2\) give exponent
\((2\gamma-1)/3\), so \(\gamma<13/8\) with fixed slack
pays strictly below \(3/4\). For example individual
\(H^{1.6}\) windows are not paid by (1) in long-gap boxes,
but this simultaneous restriction gives exponent \(11/15\).
For the [cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md),
let \(r=\gcd(u,u')\), \(s=\gcd(v,v')\) be the literal
same-shore gcds. The actual integral normalized determinants
are \(D_\pm/(rs)\) since \(rs\mid k\). Imposing fixed windows
on these normalized addresses gives the same power conclusion
when \(rs=H^{o(1)}\): enumerate the actual small \(r,s\)
at subpower cost and multiply the window widths by \(rs\).
This does not apply the polynomial-height \(1/3\)-exponent
menu to a smaller frozen inventory at stretched-exponential
precision.

One can also require **both** preassigned residues
\(D_\pm\equiv d_\pm\pmod q\) at the same fixed odd \(q\le H^C\),
where the true maximum root after orientation is a unit
(e.g. \(q\) is \(y\)-rough). On the true box where
\(g=\gcd(q,k)\) is fixed, (4) sharpens to
\[
    \ll H^{o(1)}U^{1/3}
       (1+J_1/q)^{1/3}\,(1+J_2/(q/g))^{1/3}.                  \tag{5}
\]
The sign orientation reflects residues as well as windows.
The first step uses
\(u'^2\equiv u^2-(d_+-d_-)\pmod q\). Every actual solution
is a unit, so each odd prime power has at most two classes
by unique lifting of each unit root modulo the prime. Thus
\(2^{\omega(q)}=H^{o(1)}\) classes suffice, uniformly without
a squarefree restriction. Once \(k\) is known, the affine
congruence for \(v\), if soluble, fixes one class modulo
\(q/g\); the second residue does not give another independent
modulus at this step. If \(g\) is hidden, use a true divisor
menu, a fixed box, or a uniform bound for \(g\), not an
unproved unit condition on \(k\).

The capacity in (5) refers to the actual number of progression
indices. In a nonunit progression divide the gcd of residue
and step, which also divides the true smooth root. The actual
reduced root is a unit at the reduced step. A genuine divisor
at the threshold of the number of indices is therefore also
coprime to that step and selects one class of indices; the
same divisor argument bounds the smooth progression by
\(H^{o(1)}(1+\text{length}/\text{step})^{1/3}\).
In the special case of a rough modulus all the true roots
are already units. At \(U,K\asymp H\), full width and
\((k,q)=1\), a **fixed** \(q=H^\alpha\), \(\alpha<1\),
costs \(H^{1-2\alpha/3+o(1)}\). If one were instead summing
a full true smooth menu of moduli at that polynomial height
and keeping the required root-unit conditions, its
\(H^{\alpha/3+o(1)}\) cost would remove half that saving.
No such menu, residue placement, or coverage is forced here.

A variable modulus can instead be recovered without paying
a whole menu in the second step. Work in a declared orientation
with \(u'\asymp U\); retain a prescribed **first** window
of width \(W_X\) for the real \(D_+-D_-\), independent of
the hidden \(q\). Require \(D_\pm\equiv d_\pm(q)\pmod q\)
with \(d_+(q)-d_-(q)\equiv c\pmod q\) for one preassigned
integer \(c\) of polynomial height. The narrower window of
width \(W_V\) for one \(D_\pm\) may now depend on the exposed
\(u,u',q\), but not on \(v\). If \(q/(q,k)\ge Q\), the
number of physical words admitting some such \(q\) is
\[
 \ll H^{o(1)}U^{1/3}
  (1+\min\{K,W_X/U\})^{1/3}
  (1+\min\{U,W_V/K\}/Q)^{1/3}+H^{o(1)}U^{1/3}.               \tag{6}
\]
In fact after the first real square window, \(q\) divides
the actual \(u^2-u'^2-c\), so its nonzero branch recovers
divisor-many \(q\)'s and the second step retains the true
progression saving. At literal zero, \(c=0\) would force
\(k=0\); for \(c\ne0\), factor
\(c=(u-u')(u+u')\) to recover \((u,u')\), and count one
true root \(v\) directly. The latter term counts physical
words, not all possible modulus labels on that zero branch.
This version does not open a square root modulo \(q\), so
has no oddness or root-unit requirement. Its fixed first
window and fixed residue difference are additional gates.

The width windows in (4) are prescribed before the hidden
endpoints. In particular covering the full two-address range
by equal \(H^\gamma\) windows would cost \(H^{4-2\gamma+o(1)}\)
boxes, and does not give a whole-stock energy bound. Neither
high true row multiplicity nor the original angle selection
is known to put a sufficient portion of the actual mass
in any of the stated boxes.
