# C03 checkpoint 118 — fixed two-port outer translations force one partner pair with simultaneous common-target fibres

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED two-port compression of C04 Branch C1. Scalar eighth remains OPEN at classification/lifting of the resulting simultaneous cross-center fibres.

C03 checkpoint 117 treats one fixed outer exact translation \(U_*\): many partner correspondences inside the same deterministic score-translation matching force two distinct partner center states \(f,g\) to share a near-linear family of identical physical target records carrying one constant cross-center relative label.

C04's corrected Branch C1 is stronger.  On a polynomial partner substar, one may simultaneously fix a pair of exact outer translations
\[
\boxed{(U_*,V_*)}
\tag{1}
\]
for the left and right companion ports.

For every retained partner \(f\),

- the left CP73 graph contains
  \[
  K^{1-\varepsilon-o(1)}
  \]
  edges of the fixed score-translation matching \(\mathcal M_{U_*}^L\);
- the right CP73 graph contains
  \[
  K^{1-\varepsilon-o(1)}
  \]
  edges of the fixed score-translation matching \(\mathcal M_{V_*}^R\).

Taking the Cartesian product of these two edge sets and applying one second-moment argument on the common partner index yields **one same pair**
\[
f\ne g
\]
for which
\[
\boxed{
|E_f^L\cap E_g^L|
\ge
K^{1-4\varepsilon-o(1)}
}
\tag{2}
\]
and
\[
\boxed{
|E_f^R\cap E_g^R|
\ge
K^{1-4\varepsilon-o(1)}.
}
\tag{3}
\]

On the shared left targets,
\[
\boxed{
\ell_f(s')\ell_g(s')^{-1}
=
a_f^{-1}a_g
=:c.
}
\tag{4}
\]

On the shared right targets,
\[
\boxed{
\rho_f(u')\rho_g(u')^{-1}
=
c^{-1}.
}
\tag{5}
\]

Thus C04 Branch C1 compresses to a genuinely companion-aware two-port object:

\[
\boxed{
\begin{array}{l}
\text{two fixed distinct partner center-pairs }f,g,\\
\text{one fixed exact left translation }U_*,\\
\text{one fixed exact right translation }V_*,\\
K^{1-o(1)}\text{ common left target records with relative label }c,\\
K^{1-o(1)}\text{ common right target records with relative label }c^{-1}.
\end{array}
}
\tag{6}
\]

If the center star is also in C01's internally critical fixed-\(D\) branch, then
\[
D(f)=D(g)=D
\]
is fixed as well.

This is substantially narrower than a one-port all-boundary high-energy configuration: the same two center states must simultaneously align two companion physical target families, with inverse group shifts, inside one exact-\(h\) synchronized CRT book.

---

## 1. Two deterministic exact-score matchings

The outer strip score map
\[
R_C\mapsto S(R_C)
\]
is injective.

Therefore, for every integer \(U\), the relation
\[
S(s')-S(s)=U
\]
defines a partial matching
\[
\mathcal M_U
\]
on the physical outer book.

In C04 Branch C1 fix
\[
(U_*,V_*).
\]

Let
\[
\mathcal F
\]
be the retained partner family,
\[
|\mathcal F|=F\ge K^{\delta-o(1)}.
\tag{7}
\]

For each \(f\in\mathcal F\), let
\[
E_f^L\subseteq\mathcal M_{U_*}^L
\]
be its left correspondence edges at the chosen popular shift \(a_f\), and
\[
E_f^R\subseteq\mathcal M_{V_*}^R
\]
its right correspondence edges at the inverse shift.

C04 supplies
\[
\boxed{
|E_f^L|,|E_f^R|
\ge
K^{1-\varepsilon-o(1)}.
}
\tag{8}
\]

Each matching universe has size at most
\[
K^{1+o(1)}.
\]

---

## 2. Use the product matching to keep the same partner pair

Define
\[
P_f
=
E_f^L\times E_f^R
\subseteq
\mathcal M_{U_*}^L\times\mathcal M_{V_*}^R.
\tag{9}
\]

Then
\[
\boxed{
|P_f|
\ge
K^{2-2\varepsilon-o(1)}.
}
\tag{10}
\]

The product universe has size at most
\[
K^{2+o(1)}.
\tag{11}
\]

For one product edge
\[
p=(e_L,e_R)
\]
let
\[
d_p
=
\#\{f\in\mathcal F:p\in P_f\}.
\]

The total incidence is
\[
I
=
\sum_p d_p
=
\sum_f|P_f|
\ge
F K^{2-2\varepsilon-o(1)}.
\tag{12}
\]

Cauchy and (11) give
\[
\sum_p d_p^2
\ge
\frac{I^2}{K^{2+o(1)}}
\ge
F^2K^{2-4\varepsilon-o(1)}.
\tag{13}
\]

But
\[
\sum_{f,g\in\mathcal F}|P_f\cap P_g|
=
\sum_p d_p^2.
\tag{14}
\]

The diagonal contribution is at most
\[
F K^{2+o(1)}.
\tag{15}
\]

If \(\varepsilon\) is chosen sufficiently smaller than the fixed partner exponent \(\delta\), (13) dominates (15).  Thus there are distinct
\[
f\ne g
\]
with
\[
\boxed{
|P_f\cap P_g|
\ge
K^{2-4\varepsilon-o(1)}.
}
\tag{16}
\]

---

## 3. Product intersection factorizes

By definition,
\[
P_f\cap P_g
=
(E_f^L\cap E_g^L)
\times
(E_f^R\cap E_g^R).
\]

Therefore
\[
|P_f\cap P_g|
=
|E_f^L\cap E_g^L|
\,
|E_f^R\cap E_g^R|.
\tag{17}
\]

Each factor is at most
\[
K^{1+o(1)}.
\]

Combine with (16).  If, for example,
\[
|E_f^L\cap E_g^L|
<
K^{1-4\varepsilon-o(1)},
\]
then even multiplying by the maximal \(K^{1+o(1)}\) right factor contradicts (16).

Hence both
\[
\boxed{
|E_f^L\cap E_g^L|
\ge
K^{1-4\varepsilon-o(1)}
}
\tag{18}
\]
and
\[
\boxed{
|E_f^R\cap E_g^R|
\ge
K^{1-4\varepsilon-o(1)}.
}
\tag{19}
\]

This is the key advantage of taking the product before the second moment: the same partner pair survives on both companion ports.

---

## 4. Left relative label is constant

Take a common left edge
\[
(s,s')\in E_f^L\cap E_g^L.
\]

The CP73 equations are
\[
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f,
\tag{20}
\]
\[
\ell_{e_0}(s)\ell_g(s')^{-1}=a_g.
\tag{21}
\]

Eliminating the common anchor label gives
\[
\boxed{
\ell_f(s')\ell_g(s')^{-1}
=
a_f^{-1}a_g
=:c.
}
\tag{22}
\]

Because \(\mathcal M_{U_*}^L\) is a matching, the common edges in (18) have distinct second target records \(s'\).

So (22) holds on
\[
K^{1-4\varepsilon-o(1)}
\]
distinct physical left targets.

---

## 5. Right relative label is the inverse constant

Take a common right edge
\[
(u,u')\in E_f^R\cap E_g^R.
\]

The right CP73 convention is
\[
\rho_{e_0}(u)\rho_f(u')^{-1}=a_f^{-1},
\tag{23}
\]
\[
\rho_{e_0}(u)\rho_g(u')^{-1}=a_g^{-1}.
\tag{24}
\]

Eliminating the anchor label,
\[
a_f^{-1}\rho_f(u')
=
a_g^{-1}\rho_g(u').
\]

Therefore
\[
\boxed{
\rho_f(u')\rho_g(u')^{-1}
=
a_fa_g^{-1}
=
c^{-1}.
}
\tag{25}
\]

Again the fixed-\(V_*\) relation is a matching, so (25) holds on
\[
K^{1-4\varepsilon-o(1)}
\]
distinct right physical target records.

---

## 6. The two-port configuration is stronger than separate one-port compression

Checkpoint 117 could be applied separately on the left and right, but that might produce different partner pairs.

Checkpoint 118 proves one pair \(f,g\) simultaneously realizes both.

Thus any surviving Branch C1 family must support:

- one left all-boundary constant-relative-label fibre of exponent-full size;
- one right all-boundary constant-relative-label fibre of exponent-full size;
- the two relative group elements are exact inverses;
- the two target families are companion roles in the same exact-\(h\) CRT book;
- the source pair \(f,g\) is identical in both fibres.

This is exactly the simultaneous source-locus rigidity object requested by C04 checkpoint 73, now with exact outer translations fixed.

---

## 7. Fixed center carry strengthens the arithmetic target

If C01's two-stage exact-carry dichotomy is on its internally critical branch, the entire CP73 star sits inside one literal center carry
\[
D.
\]

Then the selected \(f,g\) satisfy
\[
\boxed{
D(f)=D(g)=D.
}
\tag{26}
\]

The full terminal data are then

\[
\boxed{
(D,U_*,V_*,h,p\text{-rows},c)
}
\tag{27}
\]

plus two fixed center-pair states \(f,g\), with two near-linear target families satisfying (22) and (25).

Any positive-dimensional algebraic realization of this configuration is therefore already a bounded-complexity candidate for exact carrier lifting.

---

## 8. Exact successor

The next algebraic theorem should classify simultaneous solutions of

\[
\ell_f(s')=c\,\ell_g(s')
\tag{28}
\]
and
\[
\rho_f(u')=c^{-1}\rho_g(u')
\tag{29}
\]

on exponent-full physical target subsets of one synchronized exact-\(h\) book, with fixed exact translations \(U_*,V_*\).

Two acceptable outcomes:

1. **generic finiteness / source resonance:** such large fibres force \(f,g\) into one explicit bounded-degree reflection/backtrack/shared-root/source-alignment locus;
2. **exact carrier:** the target families themselves lie on one bounded-degree characteristic-zero carrier, paid by C02's terminal cross-prime threshold.

A generic finite-field dimension count alone is insufficient; the exact-\(h\), fixed-translation and two-port companion constraints must be retained.

---

## 9. Verdict

**PROVED:** C04's fixed two-port translation-pair branch forces one same pair of partner center states to have exponent-full common-target constant-relative-label fibres on both ports.

**PROVED:** the two relative group shifts are inverses.

**NEXT:** classify/lift this simultaneous two-port cross-center fibre.
