# Real interval and congruence together: the two sharp row thresholds

**PROVED under the [critical low-fold and minimal joint growth
hypotheses](../notes/original-real-jet-rows.md).** The unrestricted
cubic eighth moment remains **OPEN**.

Write \(Q=n^{\beta+o(1)}, R=n^{\rho+o(1)}\), with
\[
  d=\beta+\rho,\quad 2/3<d\le6/7,\qquad
  0<\rho\le\min(3d-2,\,2/5).                          \tag{1}
\]
For almost every prime \(q\in[Q,2Q]\), partition the roots by their
residue \(r\) modulo \(q\) **and** a fixed grid of intervals \(I\)
of width \(M/R\), with any common offset. Put
\[
 Y_{r,I}=\{(x-r)/q:x\in X\cap I,\ x\equiv r\bmod q\},
 \qquad V(Y)=\{(y,y^2,y^3):y\in Y\}.
\]
For all but \(o(n)\) original roots their rows \(Y=Y_{r,I}\)
have \(m=|Y|=n^{1-d+o(1)}\), and for every fixed \(s\ge6\)
the following simultaneous support sizes hold. Write
\(D=sV(Y)-sV(Y)\), \(h=\Delta y\) for its first coordinate and
\(W=M/(qR^2)\).
\[
 \begin{aligned}
 |sV(Y)|&=m^{6+o(1)},&
 |sY|&=n^{\min(2-d,\,6-6d)+o(1)},\\
 |D\cap\{h=0\}|&=n^{(4-5d)_++o(1)},&
 |D\cap\{q\mid h,\ |h|\le W\}|&=n^{6-7d+o(1)},\\
 \#\{(z\bmod q,\lfloor z/W\rfloor):z\in sY\}
     &=n^{d+o(1)} .
 \end{aligned}                                                       \tag{2}
\]
The exceptional roots may depend on the grid. None of these formulas
replace the joint address in the last line by the residue alone.

## 1. A double-root test in both places

For equal lengths \(t\), count differences in a row with
\(h=qk,\ |h|\le W\). The [true jet](../notes/original-jet-critical-rows.md#3-the-integer-lift-and-the-number-of-possible-rows)
gives
\[
 (\Delta x,\Delta x^2,\Delta f)=q^2(k,u,v),\qquad
 v\equiv (3ar+b)u+(c-3ar^2)k\pmod q.                                \tag{3}
\]
At fixed residue the transform is injective on actual triples.
There are at most two possible residues for a fixed \(k,u,v\)
unless all three vanish modulo \(q\). This assertion is about the
residue, not the interval. The raw bound gives
\[
 |k|\le M/(q^2R^2)=n^{2-2d+o(1)}.
\]
Only \(n^{o(1)}\) multiples of \(q\) are possible by \(3d-2\ge\rho\).

For an interval with centre \(l\), Taylor expansion gives
\[
 |q^2u|\ll_t M^2/R^2,\qquad |q^2v|\ll_{f,t} M^3/R^2,
 \quad
 q^2\{v-(3al+b)u-(c-3al^2)k\}=a\,\Delta(x-l)^3.                     \tag{4}
\]
Indeed \(|\Delta x|\le M/R^2\), the constant terms cancel,
and the last quantity is \(O_{f,t}(M^3/R^3)\).
Fix one integer \(k\) and normalize
\[
 K=\frac{q^2 R^2 k}{M},\quad U=\frac{q^2 R^2u}{M^2},\quad
 V=\frac{q^2 R^2(v-bu-ck)}{3aM^3},\quad \xi=\frac lM.
\]
By (4), \(K,U,V,\xi\) are bounded and
\[
                    |V-\xi U+\xi^2 K|\ll_{f,t} R^{-1}.                \tag{5}
\]
The centres \(\xi\) are spaced by \(1/R\). The leading coefficient
\(K\) may be small or even zero; the count below includes that
possibility. Count distinct regular \((U,V)\)'s **across all rows**
at the given \(k\), then charge the possible centres and residues
for each. Let \(N=n^4/(q^4R^4)\).

For any \(R^{-1/2}\le D\le1\), a square of side \(D\) in
\((U,V)\) contains at most \(LND^2\) distinct pairs, with
\(L=n^{o(1)}\). Indeed use
[the local congruence bound (3)](../notes/original-real-jet-rows.md#2-pricing-simultaneous-congruences-in-a-real-box)
at \(h=2\), \(T=R^2/D\), on the original two readings divisible
by \(q^2\) at fixed raw. The bounded triangular shear costs only
a constant number of translates. Here \(R^{5/2}\le n^{1+o(1)}\)
and \(2\beta+(5/2)\rho=2d+\rho/2\le 2\) by (1).
The same estimate at \(D=1\) bounds the entire bounded domain
up to constants.

* In a dyadic band \(D\le |2K\xi-U|\le2D\) with
  \(D\ge R^{-1/2}\), each pair has \(O_{f,t}(1+1/D)\)
  eligible centres: on either monotone branch with derivative
  magnitude at least \(D\), (5) cuts out length \(O_{f,t}(1/(RD))\).
  All eligible pairs are within \(O_{f,t}(D)\) of
  \((2K\xi,K\xi^2)\) by (5). This curve has bounded length,
  so \(O_{f,t}(1+1/D)\) squares of side \(D\) suffice to cover
  that tube. The incidence count is \(O_{f,t}(LN)\) per band,
  including the bounded range above \(D=1\).
* For \(|2K\xi-U|< R^{-1/2}\) the tube has width
  \(O_{f,t}(R^{-1/2})\) about a curve of length \(O(|K|)\).
  It takes \(O_{f,t}(1+|K|\sqrt R)\) squares of side
  \(R^{-1/2}\). Each pair admits at most
  \(O_{f,t}(\min(R,\sqrt{R/|K|}))\) centres, with the first
  bound used when \(K=0\). For \(K\ne0\) this follows by
  completing the square in (5): the inverse image of any interval
  of width \(O_{f,t}(1/(R|K|))\) under squaring is covered by two
  intervals of length \(O_{f,t}(1/\sqrt{R|K|})\).
  Multiplying by the per-square count \(LN/R\) again gives
  \(O_{f,t}(LN)\); use \(|K|=O_t(1)\).

Thus after summing bands and using at most two residues from
(3), the regular triples at a fixed \(k\), counted over all
residues **and intervals**, cost at most
\[
                             LN=n^{4-4d+o(1)}.                        \tag{6}
\]
Using \(O(R)\) fine tiles of real precision \(1/R^3\) per
interval would instead demand \(R^3\le n^{1+o(1)}\). The real
double-root count is what allows \(R=n^{2/5+o(1)}\).

For a multiple of \(q\) among the \(k\)'s, price the exceptional
\(u,v\equiv0\bmod q\) separately **in each row**. Now the coarser
box \(C_{R^2}\) from (4) suffices: both actual higher readings are
multiples of \(q^3\) and \(3\beta\ge 2-2\rho\). The same local
bound at \(h=3,T=R^2\) gives \(L\) possibilities per row. This
includes the zero triple.

## 2. Saturation and exact thinning

Divide (6) by \(qR\) for the raw-zero bound and first sum over
\(k\) for the short congruence bound. The exceptional triples
add at most \(L\) per row. To remove the short congruence gate,
partition the possible raw sums into \(O_t(qR)\) pairs of a
residue and a real bin of length \(W\), then subtract a base
inside each pair, doubling order if needed. The resulting upper
exponents in a typical row are
\[
       (4-5d)_+,\qquad 6-7d,\qquad 6-6d
\]
respectively. To justify root-weighted typicality, the
[all-grid estimate](original-critical-all-grids-and-raw-square-lifting.md)
at pitch \(q\), length \(M/(qR)\ge n^{1+\eta}\) for some fixed
\(\eta>0\), gives \(\sum_{r,I}|Y_{r,I}|^2\le Ln^{2-d}\)
including the diagonal. Markov at each fixed exponent loss and
Cauchy therefore discard only \(o(n)\) roots. Small rows below
\(n^{1-d-\epsilon}\) also contain only \(o(n)\) roots in total.
A slow diagonal permits common subpower losses and a slowly
growing order.

As in the [pure residue case](original-jet-critical-rows.md#1-saturation),
the six-letter lower bound \(|6V(Y)|\ge m^{6-o(1)}\) follows from
the weighted Vinogradov theorem at polynomial height. Project onto
the integer raw sum or the joint address in (2); subtract in the
largest fibre. The corresponding ranges have at most
\(O_s(1+M/(qR))\) and \(O_s(qR)\) options. Each restricted-stock
upper therefore forces the matching projected lower and conversely
the matching restricted lower. This proves (2).

For \(d\ge4/5\) the raw-zero defects are subpower, so a further
subset \(Y'\) of size \(m^{1-o(1)}\) has exact preservation of
squares and cubes under any fixed-order raw equality. For \(d=6/7\)
even
\[
      q\mid\Delta y,\qquad |\Delta y|\le M/(qR^2)
       \quad\Longrightarrow\quad
             (\Delta y,\Delta y^2,\Delta y^3)=(0,0,0)                 \tag{7}
\]
on that subset. Indeed choose a subpower prime dividing none of the
gcds of the nonzero restricted defect vectors, and take one largest
residue class of the roots modulo this prime, as in the
[exact thinning argument](original-jet-critical-rows.md#2-a-genuine-exact-thinning).
All scales in (2) persist on \(Y'\). Thus two distinct raw word
sums of the same residue must be separated by **more** than \(W\).

For example take \(\beta=4/7,\rho=2/7\). In terms of \(m\), the
rescaled row has width at most \(m^{8+o(1)}\), the prime has size
\(m^{4+o(1)}\), and \(W=m^{6+o(1)}\). There are
\(m^{6-o(1)}\) actual six-letter raw sums, addressed by one residue
and one of \(m^{2+o(1)}\) real bins, and (7) determines all three
integers at each address. The real and modular readings are not
being taken on different subsets.

**Next test.** Can these exact three-moment lifts exist at the
simultaneous sizes \(m^4,m^2,m^6\) just displayed? In particular,
a dense set of occupied addresses alone need not give an ordinary
affine extension of the two higher readings. At the other threshold
\(d=4/5,\ \beta=\rho=2/5\), both the real and modular row
indices have size \(m^{2+o(1)}\) and sixfold integer raw sums
nearly fill their entire possible \(m^{6+o(1)}\) range. Neither
mixed row rigidity nor the unrestricted scalar theorem has been proved.

[Finite arithmetic tests](../experiments/original_real_jet_rows.py)
