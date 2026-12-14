# Simultaneous real and prime localization of the true jet

**PROVED conditional structure; the scalar eighth moment is OPEN.**
Assume exactly the [critical model and (1)](original-jet-critical-rows.md)
with \(\lambda=0\): \(n\) true roots in \([-M,M]\) at
\(M=n^{2+o(1)}\), \(f(x)=ax^3+bx^2+cx+e\) fixed integral,
\(a\ne0\), and at every fixed order
\[
 |t f(X)|\le n^{2+o(1)}, \qquad |tG-tG|\le n^{6+o(1)},
 \qquad G=\{(x,x^2,f(x)):x\in X\}.
\]
We can simultaneously localize the roots to an interval and a
residue class, without losing either of the jet thresholds. This
also lowers the required prime size. It is not a deduction from
an arbitrary fifth-scale excess.

## 1. Localized square and score alphabets

Write \(L=n^{o(1)}\) for changing losses. The integral raw-zero
stock and its horizontal fibre are
\[
 H_s=\{(u,v):(0,u,v)\in sG-sG\},\qquad B_s=\{u:(u,0)\in H_s\}.
\]
For \(s\) sufficiently slowly tending to infinity,
\[
 |H_s|=n^{4+o(1)},\qquad |B_s|=n^{2+o(1)}.                            \tag{1}
\]
Indeed the [all-grid bound (3)](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md)
and its second moment give \(n^{2-o(1)}\) different raw
differences. Adding their representatives bounds \(H_s\) from
above. For the lower bound,
[Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220)
applied at six letters gives at least \(n^{6-o(1)}\) true
three-moment vectors by Cauchy (the integral cubic is a triangular
change of the three powers). Subtract a base in a largest raw
fibre. Likewise, subtracting in a largest score fibre of \(H_s\)
gives the lower bound for \(B_{2s}\), since every fixed signed
score fold has at most \(Ln^2\) values by the low-fold assumption
and Plünnecke–Ruzsa on \(2f(X)\). The upper bound for \(B_s\)
is [§2 of the jet test](original-jet-critical-rows.md). All of
these fixed-order bounds persist to a sufficiently slow diagonal.

Let \(T=n^{\tau+o(1)}\) for fixed \(0<\tau\le1\), and set
\[
 C_T=[-M^2/T,M^2/T]\times[-M^3/T,M^3/T].
\]
We will need **both** local alphabet sizes, simultaneously:
\[
 \begin{split}
 |H_s\cap s C_T|&=L^{\pm1} n^4/T^2,\\
 |B_s\cap[-sM^2/T,sM^2/T]|,\quad
 |\pi_v(H_s\cap s C_T)|&=L^{\pm1} n^2/T .                            \tag{2}
 \end{split}
\]
Here \(s\) can grow sufficiently slowly and \(\pi_v\) means the
original score, not a real linear combination. Constant dilations of
the windows do not matter. We give the local upper and lower
arguments separately.

### Two-dimensional real occupancy at exact raw zero

First take \(\tau<1\).

Put \(W=M/T\). For every \(n\le W'\le M\), at most \(LW'\)
ordered pairs of roots have distance at most \(W'\), by Cauchy
and the all-grid estimate with pitch one, including the diagonal.
Consequently there are three ordered clusters of \(\gg n\) roots
with pairwise distances between different clusters at least
\(M/L\): for instance take disjoint blocks of consecutive order
statistics with gaps of a fixed fraction of \(n\) between them;
a short gap would put that many roots in too short an interval.
In each cluster at least \(T/L\) bins of length \(W\) are occupied
by Cauchy. Choose one root per occupied bin.

Triples, one root per cluster, give at least \(T^3/L\) boxes of
the three sums at widths \(W,M^2/T,M^3/T\). Indeed if two triples
fall in one box, their first three normalized power sums
(normalize roots by \(M\)) differ by \(O_f(1/T)\). By Newton
identities so do the coefficients of the two monic polynomials
with these roots. Evaluating one polynomial at a root of the
other and using the two intercluster gaps shows the matched
normalized roots differ by \(O_f(L/T)\). This costs at most \(L\)
choices, by the selection of the roots.

Fix a raw bin giving at least \(T^2/L\) different higher-coordinate
boxes, choose one representative per box and thin the box indices
modulo a sufficiently large constant for separation. By the all-grid
lower bound (3) at \(W\ge n^{1+\eta}\) for some \(\eta>0\) and
Cauchy, at least \(W/L\) distinct integers \(h\), \(|h|\le W\),
occur as actual chords \(x'-x''\). Add one such chord in all
coordinates to each triple, independently for every \(h\).
The higher-coordinate shift is in \(O_f(1)C_T\); different selected
triples stay separated, and for a given triple the integer raw
sums are distinct. All resulting raw sums lie in an interval of
length \(O(W)\). Thus some **exact** raw sum carries \(T^2/L\)
separated higher readings. Subtracting one base there gives as
many separated representatives in \(H_5\), with separation
larger than any prescribed constant times the respective box
width in at least one coordinate.

Adding these representatives to \(H_s\) restricted to *any*
translate of \(C_T\) bounds that restriction by \(Ln^4/T^2\).
The same holds with \(s C_T\) for slowly growing \(s\), by covering.
Conversely partition \(H_s\) into \(O_f((sT)^2)\) such boxes and
subtract in the largest one. This proves the planar line of (2).

### No lost factor of T on the score projection

Partition the global \(B_s\) into \(O(sT)\) intervals and subtract
in the largest to obtain the local horizontal lower bound. For
the score lower bound use the **short-chord** form of
[the summed prime tables, (1)](original-summed-prime-translations.md)
with pitch \(1\), chord length \(W\), padding \(M\) to at least
\(n^2\) if necessary, and \(\sigma=n^{2}/M=n^{o(1)}\).
Its length hypothesis \(W\ge n^{1+\eta}\sigma^{-3}\) holds for
some fixed \(\eta>0\). For every fixed loss \(\xi>0\), a fixed
number of signed chords gives at least \(W\sigma^2 n^{-\xi}\)
different scores at raw zero. **Each chord** is short in both
higher coordinates, by the mean value theorem. These are genuine
points of \(H_s\cap s C_T\) after a constant-factor enlargement of
order and width. Taking losses to zero slowly gives \(n^2/(TL)\)
local score values. Adding horizontal representatives to score lifts
is injective. The planar upper therefore forces the matching upper
on each alphabet, proving (2).

For \(\tau=1\) use an auxiliary \(T_0=n^{1-\epsilon}\).
The upper bounds for the smaller windows follow from those at
\(T_0\), losing at most \(n^{2\epsilon+o(1)}\). For the local
score lower bound take one lift per score from the \(T_0\)
window, partition into \(O((1+T/T_0)^2)\) smaller boxes and
subtract a base in a largest box. The different scores remain
different, costing at most \(n^{2\epsilon+o(1)}\) before
comparison of \(T_0\) and \(T\). The horizontal and planar
lowers follow by partitioning the global sets as before. Let
\(\epsilon\) decrease sufficiently slowly. The same conclusions
apply uniformly for scales with exponents in any closed
subinterval of \((0,1]\), by the same argument on subsequences.

## 2. Pricing simultaneous congruences in a real box

For \(Q=n^{\beta+o(1)},\ \beta>0\), almost every prime
\(q\in[Q,2Q]\) has, for \(h=2,3\), the following property:
at any prescribed integer raw reading, any prescribed pair of
residues modulo \(q^h\) in the two higher readings, and *any*
translate of \(C_T\), the number of distinct higher pairs
coming from \(tG-tG\) is at most
\[
                       L\,\max(1,n^2/(Tq^h))^2.                       \tag{3}
\]
In fact the two local alphabets in (2) have subpower doubling:
doubling sends each into the corresponding enlarged alphabet at
order \(2s\), and both lower and upper orders can be chosen on
the same slow diagonal. They have polynomial height and were
chosen before seeing \(q\). Apply the
[scalar prime-power theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md)
to these two alphabets. Adding each horizontal representative to
one genuine lift of each score representative gives at least
\(L^{-1}\min(n^2/T,q^h)^2\) different residue pairs in
\(H_{2s}\cap 2sC_T\). Subtract one base in the stock to be
bounded in (3), producing genuine points in \(H_{2t}\cap 2C_T\)
with both coordinates divisible by \(q^h\). Add the residue
representatives injectively and use the planar upper in (2).
Only the alphabets, not the translated boxes, enter the exceptional
set. Fixed \(t\), or any sufficiently slowly growing common order,
is allowed. The estimate is simultaneous for \(n^{\tau_0}\le T\le n^{1+o(1)}\)
for any fixed \(\tau_0>0\) (with any specified upper endpoint of
this form): for a fixed exponent loss take a finite power mesh,
using the next larger window for the upper bound and a union
bound over the mesh. Then diagonalize. In particular no
exceptional-prime bound with power savings is needed here.

[Mixed jet theorem and endpoint](../checkpoints/original-real-jet-rows.md)
· [finite audit](../experiments/original_real_jet_rows.py)
