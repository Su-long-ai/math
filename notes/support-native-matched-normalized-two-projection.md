# Divided native matching projections: a nonpure transverse chart and the pure obstruction

**Unrestricted scalar eighth moment OPEN.** This is the *same*-prime
first normalized chart of the two actual recuts, not a transfer of
[the characteristic-zero two-projection theorem](https://github.com/Su-long-ai/math/commit/03eb30e7331b4921bfb6f5e28f131a409e5a3477)
to a singular score reduction. The distinct scores of the original
scalar data are not replaced by first-digit scores globally. We do
not assume such a chart's two test curves are supplied.

## 1. Exact inputs and the right normalized observables

Let \(f(z)=z^3+\kappa z\) be the depressed fixed integral cubic.
Take a genuine quartet with
\[
 s=f(x)-f(y)-f(u)+f(v),\quad G_1=f(x)-f(y),\quad
     G_2=f(x)-f(u),\quad
         R_1=\frac{u-v}{x-y},\quad R_2=\frac{y-v}{x-u}.
\]
On a true matching \(q=p^a\mid x-y,u-v\), \(p>3,a\ge1\), use
\[
 r=\frac{x+y}{2},\quad t=\frac{u+v}{2},\quad
 a_1=\frac{x-y}{q},\quad b_1=\frac{u-v}{q},\quad S=s/q .
\]
They are honest rational/integer quantities, not free replacement
variables. On the open chart use
\[
 G=G_1/q,\quad R=R_1,\quad
 J=G_2-s/2,\quad
 L=\frac{2(R_2-1)}{q(R_2+1)}=\frac{b_1-a_1}{r-t},\quad
 L_0=(R-1)G.
\]
The reference score \(s\) is literal and already fixed wherever the
second curve is transformed; no target-dependent change of an input
\(s\) is being claimed. The exact Taylor identities are
\[
 \begin{split}
 G&=a_1(3r^2+\kappa+q^2a_1^2/4),\\
 G-S&=b_1(3t^2+\kappa+q^2b_1^2/4),\\
 J&=f(r)-f(t)+3q^2(ra_1^2-tb_1^2)/4 .
 \end{split}
\]
Hence for reductions modulo every \(p^b,\ b\le2a\), one may write
\(F(z)=3z^2+\kappa\) and
\[
       S=a_1F(r)-b_1F(t),\qquad G=a_1F(r),\quad
       R=b_1/a_1,\qquad J=f(r)-f(t).
\]
Along with the exact \(L\) this is the actual **divided** chart.
The unsubtracted \(s\equiv0\), \(G_1\equiv0\), \(R_2\equiv1\)
do not give two independent generic tests there. E.g. in the
pure inert-cube first residue they already follow from the same
raw paired reductions.

## 2. A uniform joint point decoder on the full matched chart

Assume the relevant denominators and \(S,F(r),F(t),a_1,b_1,r-t\)
are units at \(p\), and put
\[
                k=\frac{RG}{G-S}=\frac{F(r)}{F(t)}.
\]
On the subchart \(R\ne1\bmod p\), \(L,L_0\) are units. Let
\(d_0=r-t\). Then
\[
 [3JL-(1+1/k)L_0]^2-\frac{L_0^2}{k}
                       =-3\kappa\,d_0^4 L^2.              \tag{1}
\]
Indeed \(L_0/L=d_0F(r)\), and
\(3J-d_0(F(r)+F(t))=d_0(3rt+\kappa)\). The identity
\((3rt+\kappa)^2-F(r)F(t)=-3\kappa(r-t)^2\) proves (1).

If \(p\nmid\kappa\) and both genuine divided points
\((G,R),(J,L)\) are supplied modulo \(p^b\), (1) determines
\(d_0^4\) at that precision, hence at most four **unit**
values of \(d_0\) by simple Hensel lifting. Then recover
\(F(r)=L_0/(Ld_0)\), \(F(t)=F(r)/k\), and
\(r+t=(F(r)-F(t))/(3d_0)\); \(a_1,b_1\) follow. No
singular \(r=0\) square-root case is needed. This recognizes
the entire \(r,t,a_1,b_1\) chart, not only two abstract
projected incidences. At \(b=2a\) the points contain
more *divided* precision than just \(q\), a conditional
receiver rather than a supplier of those digits.

## 3. Two low-degree tests on the genuine three-dimensional unit chart

Work first over \(\mathbb F_p\), \(p\nmid 6\kappa\), fix \(S\ne0\)
and use the ordinary open subset above with \(k\ne1\),
\(R\ne1\). For **arbitrary nonzero** test curves
\(P_1(G,R)\), \(P_2(J,L)\) of degrees \(D_1,D_2\), there
are \(O(D_1D_2p)\) actual matched-chart states satisfying
both. This count is modulo \(p\), not automatically
\(O(D_1D_2p^2)\) for the thickened two-curve chart;
singular reductions are not silently Hensel-simple.

For fixed \((G,R)\), the actual anchor pair lies on the
smooth irreducible conic \(F(r)=k F(t)\);
\(a_1=G/F(r), b_1=Ra_1\). The second map is
\[
           J=f(r)-f(t),\qquad L=L_0/[(r-t)F(r)] .
\]
At its two infinity places \(r/t\to\ell=\pm\sqrt k\).
If \(k^3\ne1\), the two \(J\)-poles have order 3 and
\(L\) vanishes to order 3; the unordered limits of \(JL\)
there are the distinct nonzero values
\[
          B_\pm=\frac{L_0(k+1\pm\sqrt{k})}{3k}.
\]
These are also intrinsic to the normalized second image
curve: a \(J\)-pole on the image must lift to a \(J\)-pole
on the source conic. Distinct limiting values cannot be
at the same image place. The ratio of squared sum to
squared difference is \((k+1)^2/k\), which determines
at most two \(k\)'s, and then the squared difference
reads \(L_0\) up to sign. This includes \(k=-1\).
If \(k\) is a nontrivial cube root of unity, one possible
limit is zero, even if its \(J\)-pole cancels; the other
is nonzero and formulas at the noncancelling place read
\(L_0\) for each of those at most two \(k\)'s. Conversely
the two-nonzero-limit case cannot be this exceptional
one. Finally \((k-1)G=L_0+kS\) and \(R=1+L_0/G\)
read the original first parameter. It follows that each
fixed component of \(P_2\) can contain the entire second
image of only \(O(1)\) first parameters.

There are \(O(D_1p)\) first parameters. Unless the
pullback of \(P_2\) contains the conic, clearing the
displayed denominator gives a polynomial of degree
\(O(D_2)\), so Bézout gives \(O(D_2)\) anchor pairs.
The \(O(D_2)\) exceptional first parameters just described
have \(O(p)\) anchor pairs. This proves the count in
the actual four coordinates at fixed \(S\), not a product
of independent two-dimensional marginal occupancy bounds.

## 4. Actual failures outside the clean transverse theorem

For pure \(\kappa=0\), the fixed-first-parameter conic
splits into \(r=\ell t\), \(\ell^2=k\); on each branch
\(JL=L_0(k+\ell+1)/(3k)\) is identically constant.
For a fixed \(c\ne0\), put
\[
 P_2(J,L)=JL-c,\qquad
 P_1(G,R)=[3c RG-L_0(RG+G-S)]^2-L_0^2 RG(G-S).
\]
This is a nonzero bounded-degree test (e.g. at \(R=1\)).
For all but \(O(1)\) choices \(\ell\), take
\(L_0=3c\ell^2/(\ell^2+\ell+1)\),
\(G=(L_0+\ell^2S)/(\ell^2-1)\), \(R=1+L_0/G\), and
let \(t\) vary over units, \(r=\ell t\).
This gives \(\gg p^2\) **whole actual first-digit
states** with both tests, despite the full ordinary unit
screen. They are genuine raw residue configurations:
\(x=r+q(a_1+1),y=r+q,u=t+q(b_1+1),v=t+q\) gives
four distinct positive rows with the true score in the
specified normalized \(S\) class. Their exact \(s\)'s
can vary; this is not an integer fixed-\(s\) excess
example. The pure identity remains valid modulo every
\(p^b\) through \(b=2a\) by the Taylor identities.

Even nonpure \(\kappa\) needs the two displayed guards.
For \(R=1\), \(L=0\) and \(S=a_1(F(r)-F(t))\);
for varying \(r,t\) this gives \(\gg p^2\) states on
the two literal lines. If \(k=1\) and \(r\ne t\),
then \(r=-t\), \(a_1-b_1=S/F(r)\), and \((J,L)\)
runs on the fixed rational curve
\((2f(r),-S/[2rF(r)])\), independently of \(a_1\).
Its first test is \(G(R-1)+S=0\). This also gives
\(\gg p^2\) states and is not removed just by saying
the original scalar score is nonzero. Exact equal
raw gaps are separately dividend-payable in integers;
equality of the divided gaps **modulo** \(p\) is different.
The \(a_1\) or \(b_1\) nonunit chart likewise needs
its own argument.

In the matched sixth moment, exposing one actual nonzero
matched chord leaves the above quartet at a genuine
\(s\) equal up to sign to its exact score. The normalized
point or curves of this theorem are **not thereby fixed**.
In particular it gives no unconditional bound on the
three shifted cubic matchings, and the ordinary exact
\(E_6\) cannot be inserted as a proved sharp input.
After a *supplied* chart count one must still price
the real lifts, the primes, and the original mass.

[Exact finite regression](../experiments/support-native-matched-normalized-two-projection.js)
checks the unit chart at six primes with actual integer
quartet lifts; for the displayed two tests the pure case
has 9,800 clean states at \(p=101\), while the corresponding
nonpure case has none. The latter specific vanishing follows
already from (1): the two tests set its left side to zero
and its right side is a unit. The regression also sees both
nonpure exceptional families; none of these counts is an
eighth-moment excess.
