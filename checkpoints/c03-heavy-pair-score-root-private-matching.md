# C03 checkpoint 103 — a heavy modular pair-score residue forces a polynomial root-private matching, then exact-score spread or one exceptional exact-score matching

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
the modular binary-cubic score graph has subpower root degree.

Hence (1) cannot be a high-degree star phenomenon. It contains a polynomial-size endpoint-disjoint matching.

Combining that matching with the exact integer pair-score theorem yields the sharp dichotomy:

\[
\boxed{
\begin{array}{ll}
\textbf{spread branch:}
&
n^{\varepsilon-o(1)}
\text{ distinct exact integer pair scores all } \equiv C_*\pmod p,
\\[1mm]
\textbf{exceptional branch:}
&
n^{\varepsilon-o(1)}
\text{ endpoint-disjoint pairs with one common exceptional exact score }S_*.
\end{array}}
\tag{3}
\]

Thus the successor to checkpoint 102 is no longer a generic modular-curve count.

It is either:

1. a many-exact-score / second-prime CRT problem; or
2. the unique exact-score matching obstruction already allowed by the binary-cubic two-sum theorem.

## 1. The fixed-residue pair graph has subpower degree

Define the ordered pair-score graph
\[
\mathcal G_C
=
\{(u,v)\in A^2:
P(u)+P(v)\equiv C\pmod p\}.
\tag{4}
\]

Fix one first endpoint \(u\in A\).

Then \(v\) satisfies
\[
P(v)\equiv C-P(u)\pmod p.
\tag{5}
\]

For all sufficiently large retained primes, the leading coefficient of the fixed cubic \(P\) is nonzero modulo \(p\). Therefore (5) has at most three residue classes
\[
v\bmod p.
\tag{6}
\]

Each residue class contains at most
\[
1+\frac Mp
=
n^{o(1)}
\tag{7}
\]
integers in \([1,M]\), because of (2).

Hence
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

The same estimate holds after restricting to the actual sparse set \(A\).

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

This is again one cubic congruence, so it has at most three residue classes modulo \(p\), hence at most
\[
\boxed{
O(1+M/p)=n^{o(1)}
}
\tag{11}
\]
physical roots.

Therefore a polynomial heavy residue (1) cannot be supported mainly by diagonal pairs.

After deleting all diagonal pairs,
\[
\boxed{
d_C^{\rm off}
=
d_C-n^{o(1)}
=
d_C\,n^{-o(1)}
}
\tag{12}
\]
on every fixed-power heavy branch.

## 3. Greedy endpoint-disjoint matching

Forget the orientation of the off-diagonal graph.

Its ordinary root degree is at most
\[
\Delta_C
\le
6(1+M/p)
=
n^{o(1)},
\tag{13}
\]
where the factor \(2\) allows either orientation.

A maximal matching in a graph of maximum degree \(\Delta_C\) has size at least
\[
\frac{|E|}{2\Delta_C}.
\]

Thus
\[
\boxed{
\nu_C
\ge
d_C\,n^{-o(1)}.
}
\tag{14}
\]

In particular checkpoint 102's heavy residue contains an endpoint-disjoint family
\[
\mathcal M_C
\subseteq
\mathcal G_C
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

Every pair in \(\mathcal M_C\) uses two roots not used by any other pair in the family.

This is stronger than mere support cardinality and is stable under deleting a subpower number of residue/denominator exceptions.

## 4. Refine the matching by exact integer pair score

For an exact integer
\[
S,
\]
write
\[
r(S)
=
\#\{(u,v)\in A^2:P(u)+P(v)=S\}.
\tag{16}
\]

The exact binary-cubic two-sum theorem used in checkpoint 83 gives:

- for all exact scores except at most one exceptional score \(S_*\),
  \[
  r(S)\le M^{o(1)};
  \tag{17}
  \]
- for the exceptional score,
  \[
  r(S_*)\le nM^{o(1)}.
  \tag{18}
  \]

Every pair in \(\mathcal M_C\) has exact score
\[
S\equiv C\pmod p.
\tag{19}
\]

Split
\[
\mathcal M_C
=
\mathcal M_C^{\rm exc}
\sqcup
\mathcal M_C^{\rm reg},
\]
where \(\mathcal M_C^{\rm exc}\) consists of pairs of exact score \(S_*\) if such an exceptional score exists and satisfies
\[
S_*\equiv C\pmod p.
\]

At least one side has at least half the matching.

### Regular exact-score spread

If
\[
|\mathcal M_C^{\rm reg}|
\ge
\frac12|\mathcal M_C|,
\]
then every exact score occurring there has at most \(M^{o(1)}\) pair representations.

Therefore the number of distinct exact integer scores represented in the matching is at least
\[
\boxed{
\frac{|\mathcal M_C^{\rm reg}|}{M^{o(1)}}
\ge
d_C\,n^{-o(1)}.
}
\tag{20}
\]

On checkpoint 102's heavy branch:
\[
\boxed{
\#\{S:
S\equiv C\pmod p,\ 
\exists (u,v)\in\mathcal M_C,\ 
P(u)+P(v)=S
\}
\ge
n^{\varepsilon-o(1)}.
}
\tag{21}
\]

These scores are distinct integers of height \(O_P(M^3)\), all in one arithmetic progression modulo \(p\).

### Exceptional exact-score matching

Otherwise
\[
|\mathcal M_C^{\rm exc}|
\ge
\frac12|\mathcal M_C|.
\]

Then necessarily the unique exceptional exact score exists and
\[
S_*\equiv C\pmod p,
\]
and
\[
\boxed{
\#\{(u,v)\in\mathcal M_C:
P(u)+P(v)=S_*
\}
\ge
n^{\varepsilon-o(1)}.
}
\tag{22}
\]

Because \(\mathcal M_C\) is a matching, (22) is a polynomial family of pairwise endpoint-disjoint exact-score representations.

This is precisely the linear-matching obstruction which the exact two-sum theorem leaves open; it is no longer a modular ambiguity.

## 5. Why the matching extraction is normalization-safe

Checkpoint 102 uses only the positive pair-score population
\[
d_C
\]
to identify a heavy modular residue.

The matching extraction above does not alter any scalar coefficient or replace any row weight.

It only selects a subset of physical pair endpoints.

Thus it may be used as an inverse-structure consequence before deciding how to return to the full record operator.

In particular:

- no new prime is inserted;
- no character is inserted;
- no pair-score residue is declared orthogonal beyond the already-legal fixed-\(C\) block;
- no \(1/N_g\) factor is modified.

## 6. The spread branch is a genuine CRT-ready object

On the spread branch, take two distinct matching pairs
\[
U_i=(u_i,v_i),\qquad U_j=(u_j,v_j),
\]
with exact scores
\[
S_i\ne S_j,
\qquad
S_i\equiv S_j\equiv C\pmod p.
\]

Then
\[
\boxed{
p\mid S_i-S_j,
\qquad
0<|S_i-S_j|\ll_P M^3.
}
\tag{23}
\]

Each nonzero exact difference has only \(M^{o(1)}\) prime divisors in any polynomial large-prime band.

Thus a second-prime refinement, if it appears on a power fraction of pairs, has genuine divisor control and can be applied to a root-private family.

The matching is essential here: it prevents a second-prime concentration from being explained by repeated reuse of one root.

## 7. The exceptional branch is exactly the A08-type negative control

Equation (22) is not automatically contradictory.

A fixed exact binary-cubic score can support a long physical matching on the exceptional component allowed by the exact two-sum theorem.

Therefore one must not claim a subpower bound for (22).

The correct next move is to use the existing classification/negative controls for the exceptional exact-score component and test whether such a matching can simultaneously support the **full checkpoint-102 fixed-\(C\) record operator**:

- two same-sign score pairs in one record;
- the original nonzero exact scalar level;
- endpoint-disjointness;
- the fixed native shift;
- the actual B09/cofactor modulation.

This is a much narrower compatibility problem than the original heavy modular residue.

## 8. Exact successor split

Checkpoint 102's successor may now be sharpened to:

### Branch A — many exact scores

Use the root-private matching and the exact progression
\[
S=C+kp
\]
to seek a second genuine large prime / CRT refinement or an exact-score additive-energy contradiction.

### Branch B — one exceptional exact score

Classify the unique exact-score component and prove either:

1. it cannot furnish both same-sign pairs of a live fixed-\(C\) record at the nonzero scalar level; or
2. its full record carrier has subpower matching-cover / Schur complexity after the original row and B09 labels are restored.

No generic modular cubic-curve estimate is needed before this split is resolved.

## 9. Verdict

**PROVED:** every fixed modular pair-score fibre at the critical assigned prime has root degree \(n^{o(1)}\).

**PROVED:** checkpoint 102's polynomial heavy residue contains a polynomial endpoint-disjoint pair matching.

**PROVED:** that matching either spreads over polynomially many distinct exact scores or lies polynomially on the unique exceptional exact score.

**NEXT:** CRT/exact-score dispersion on the spread branch; exact exceptional-component compatibility on the exceptional branch.
