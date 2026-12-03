# C03 checkpoint 103 — a heavy modular pair-score residue forces a polynomial root-private exact-score progression

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED structural inverse for checkpoint 102's heavy pair-score residue. Scalar eighth remains OPEN.

Checkpoint 102 proves that a fixed-power centered native variance excess at one assigned critical prime
\[
p=n^{2+o(1)}
\]
forces a pair-score residue
\[
C_*\pmod p
\]
with
\[
d_{C_*}
=
\#\{(u,v)\in A^2:P(u)+P(v)\equiv C_*\pmod p\}
\ge n^{\varepsilon-o(1)}
\tag{1}
\]
for some fixed \(\varepsilon>0\).

At the critical height
\[
A\subset[1,M],
\qquad
M=n^{2+o(1)},
\qquad
p=n^{2+o(1)},
\tag{2}
\]
the modular binary-cubic score graph has subpower root degree. Hence (1) contains a polynomial-size endpoint-disjoint matching.

More strongly, the auxiliary two-sum theorem in
\[
\texttt{notes/quadratic-projection-lines.md}
\]
gives, uniformly for **every** exact score actually attained by a fixed integral cubic on the positive domain,
\[
\boxed{
r(S)
:=
\#\{(u,v)\in A^2:P(u)+P(v)=S\}
\le
M^{o(1)}.
}
\tag{3}
\]

Therefore there is no exceptional exact-score branch on the present positive physical domain.

Combining (1)--(3):

\[
\boxed{
\text{checkpoint 102 heavy residue}
\Longrightarrow
n^{\varepsilon-o(1)}
\text{ endpoint-disjoint pairs carrying }
n^{\varepsilon-o(1)}
\text{ distinct exact scores }
S\equiv C_*\pmod p.
}
\tag{4}
\]

Thus the heavy modular residue is automatically an exact-score progression / CRT-ready object.

## 1. The fixed-residue pair graph has subpower degree

Define
\[
\mathcal G_C
=
\{(u,v)\in A^2:
P(u)+P(v)\equiv C\pmod p\}.
\tag{5}
\]

Fix one first endpoint \(u\in A\). Then \(v\) satisfies
\[
P(v)\equiv C-P(u)\pmod p.
\tag{6}
\]

For every sufficiently large retained prime, the leading coefficient of \(P\) is nonzero modulo \(p\), so (6) has at most three residue classes
\[
v\bmod p.
\]

Each residue class contains at most
\[
1+\frac Mp
=
n^{o(1)}
\tag{7}
\]
integers in \([1,M]\). Hence
\[
\boxed{
\deg^+_{\mathcal G_C}(u)
\le
3(1+M/p)
=
n^{o(1)}.
}
\tag{8}
\]

By symmetry,
\[
\boxed{
\deg^-_{\mathcal G_C}(v)
\le
3(1+M/p)
=
n^{o(1)}.
}
\tag{9}
\]

## 2. Diagonal pairs are already subpower

A diagonal pair
\[
(u,u)\in\mathcal G_C
\]
satisfies
\[
2P(u)\equiv C\pmod p.
\tag{10}
\]

Again this is one cubic congruence, so there are only
\[
\boxed{
n^{o(1)}
}
\tag{11}
\]
physical diagonal pairs.

Thus a fixed-power heavy fibre has
\[
d_C^{\rm off}
=
d_C\,n^{-o(1)}.
\tag{12}
\]

## 3. Greedy endpoint-disjoint matching

Forget orientation on the off-diagonal graph. Its ordinary root degree is at most
\[
\Delta_C
\le
6(1+M/p)
=
n^{o(1)}.
\tag{13}
\]

A maximal matching therefore has size
\[
\boxed{
\nu_C
\ge
d_C\,n^{-o(1)}.
}
\tag{14}
\]

Hence checkpoint 102's heavy residue contains an endpoint-disjoint family
\[
\mathcal M_C\subseteq\mathcal G_C
\]
with
\[
\boxed{
|\mathcal M_C|
\ge
n^{\varepsilon-o(1)}.
}
\tag{15}
\]

Every pair in \(\mathcal M_C\) uses two roots unused by every other pair.

## 4. Uniform exact two-sum multiplicity

For an exact integer score \(S\), write
\[
r(S)
=
\#\{(u,v)\in A^2:P(u)+P(v)=S\}.
\]

The auxiliary theorem in
\[
\texttt{notes/quadratic-projection-lines.md}
\]
proves
\[
\boxed{
r(S)\ll_{P,\eta}M^\eta
}
\tag{16}
\]
uniformly for every attained \(S\).

For completeness, after the standard depression/linear change
\[
U=3A_3u+B_2,\qquad V=3A_3v+B_2,
\]
one obtains
\[
27A_3^2S-2J
=
(U+V)(U^2-UV+V^2+K).
\tag{17}
\]

If the left side is nonzero, choose the signed divisor \(U+V\) and solve a quadratic. If it is zero, either
\[
u+v=-\frac{2B_2}{3A_3},
\]
which has \(O_P(1)\) positive solutions, or a fixed positive-definite binary quadratic form takes one fixed value, again \(O_P(1)\).

Thus there is **no exceptional exact score** on the positive physical domain.

The weaker “at most one exceptional exact score” formulation used in checkpoint 83 is therefore superseded for this successor by (16).

## 5. Heavy modular residue forces exact-score spread

Every pair in \(\mathcal M_C\) has an exact score
\[
S=P(u)+P(v)
\]
with
\[
S\equiv C\pmod p.
\tag{18}
\]

One exact \(S\) can support at most \(M^{o(1)}\) pairs by (16). Therefore
\[
\boxed{
\#\{S:
S\equiv C\pmod p,\ 
\exists (u,v)\in\mathcal M_C,\ 
P(u)+P(v)=S
\}
\ge
|\mathcal M_C|M^{-o(1)}.
}
\tag{19}
\]

Combining with (15),
\[
\boxed{
\#\{S\}
\ge
n^{\varepsilon-o(1)}.
}
\tag{20}
\]

So the heavy modular residue contains polynomially many distinct exact scores in the single progression
\[
\boxed{
S=C+kp.
}
\tag{21}
\]

Because
\[
|S|\ll_P M^3,
\]
the progression index satisfies
\[
|k|\ll_P M^3/p=M^{2+o(1)}.
\tag{22}
\]

## 6. Root-private exact-score representatives

Choose one pair
\[
U_S=(u_S,v_S)
\]
from the matching for each distinct score \(S\) retained in (20).

Then:

- the \(S\)'s are pairwise distinct;
- all satisfy \(S\equiv C\pmod p\);
- all \(2|\mathcal S|\) roots are pairwise distinct;
- for distinct \(S,S'\),
  \[
  \boxed{
  p\mid S-S',
  \qquad
  0<|S-S'|\ll_P M^3.
  }
  \tag{23}
  \]

This is the exact root-private progression object needed for any second-prime/CRT refinement.

## 7. Divisor budget for a second large prime

For one nonzero exact difference
\[
\Delta=S-S',
\]
the number of prime divisors in any polynomial large-prime band is
\[
M^{o(1)}
\]
(and \(O_{P,\theta}(1)\) in a fixed \(p\ge M^\theta\) band), because
\[
0<|\Delta|\ll_P M^3.
\]

Hence a second-prime concentration on many score pairs cannot be attributed to a single difference carrying many eligible large primes.

The next inverse may therefore use the exact graph
\[
S\sim_q S'
\iff
q\mid S-S'
\]
on the root-private score set without a hidden divisor multiplicity loss.

## 8. Why this is normalization-safe

Checkpoint 102 uses only the positive pair-score population \(d_C\) to locate the heavy block.

The matching and exact-score refinement:

- do not alter any scalar coefficient;
- do not replace any reciprocal row weight;
- do not insert a new character;
- do not declare the exact score \(S\) an orthogonal scalar coordinate.

They are inverse-structure consequences inside the already legal fixed-\(C\) block.

## 9. Exact successor

The checkpoint-102 successor is now single-branch:

> From a root-private set of
> \[
> n^{\varepsilon-o(1)}
> \]
> distinct exact pair scores in one progression
> \[
> S=C+kp,
> \]
> extract either a second genuine large-prime/CRT structure with bounded physical fibres, or prove that the exact-score set is sufficiently additively dispersed that the fixed-\(C\) native operator is target-scale.

Useful existing inputs are:

1. checkpoint 83's cross-prime first-moment budget;
2. exact nonzero score-difference divisor bounds;
3. target-scale two-prime/CRT notes already in the repository;
4. C01's broad-score native-product mixing, now applied to an exact root-private score family.

No exceptional exact-score component remains to classify.

## 10. Verdict

**PROVED:** every fixed modular pair-score fibre at the critical assigned prime has root degree \(n^{o(1)}\).

**PROVED:** checkpoint 102's polynomial heavy residue contains a polynomial endpoint-disjoint pair matching.

**PROVED:** the positive-domain exact binary-cubic two-sum multiplicity is \(M^{o(1)}\) at every exact score.

**CONSEQUENCE:** the heavy residue necessarily contains \(n^{\varepsilon-o(1)}\) distinct exact scores in one progression modulo \(p\).

**NEXT:** second-prime/CRT or exact-score dispersion on this root-private progression.
