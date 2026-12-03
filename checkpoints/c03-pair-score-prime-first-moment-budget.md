# C03 checkpoint 83 — global first moment of the pair-score collision budget is \(n^{4+o(1)}\)

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED cross-prime budget for the nontypical \(V_p\) branch. Scalar eighth remains OPEN at the sparse exceptional-prime aggregation.

For one retained prime \(p\), let
\[
d_C(p)
=
\#\{U=(u,v)\in A^2:T(U)=P(u)+P(v)\equiv C\pmod p\},
\]
and
\[
V_p
=
\sum_{C\bmod p}d_C(p)^2.
\]

Then
\[
V_p
=
\#\{(U,V)\in A^2\times A^2:
p\mid T(U)-T(V)\}.
\tag{1}
\]

Let \(\mathcal P\) be any critical large-prime pool with
\[
p\ge M^{\theta-o(1)}
\]
for one fixed \(\theta>0\), and
\[
|\mathcal P|\le M^{1+o(1)}=n^{2+o(1)}
\]
at the critical height \(M=n^{2+o(1)}\).

Then
\[
\boxed{
\sum_{p\in\mathcal P}V_p
\ll
n^{4+o(1)}.
}
\tag{2}
\]

Consequently, for every fixed \(\eta>0\),
\[
\boxed{
\#\{p\in\mathcal P:V_p\ge n^{2+\eta}\}
\le
n^{2-\eta+o(1)}.
}
\tag{3}
\]

Thus the nontypical fixed-level branch from C02 can occur only on a
power-sparse subset of the critical first-prime pool.

## 1. Expand the prime sum by exact pair-score differences

From (1),
\[
\sum_{p\in\mathcal P}V_p
=
\sum_{U,V\in A^2}
\#\{p\in\mathcal P:p\mid T(U)-T(V)\}.
\tag{4}
\]

Split into
\[
T(U)=T(V)
\]
and
\[
T(U)\ne T(V).
\]

## 2. Nonzero exact score differences have only subpower many large-prime divisors

For physical roots in \([1,M]\), the cubic pair score has polynomial height:
\[
|T(U)|\ll_P M^3.
\]

Hence a nonzero difference
\[
\Delta=T(U)-T(V)
\]
satisfies
\[
0<|\Delta|\ll_P M^3.
\]

Every prime in \(\mathcal P\) has
\[
p\ge M^{\theta-o(1)}.
\]

Therefore the number of distinct primes from \(\mathcal P\) dividing one
nonzero \(\Delta\) is at most
\[
\frac{\log |\Delta|}{\log M^{\theta-o(1)}}
=
O_{P,\theta}(1)
\]
and in any wider polynomial first-prime band is still \(M^{o(1)}\).

There are \(n^4\) ordered pair-pairs \((U,V)\), so the complete nonzero
difference contribution to (4) is
\[
\boxed{
\ll n^{4+o(1)}.
}
\tag{5}
\]

## 3. Exact-equal pair-score energy is only \(n^{2+o(1)}\)

For an exact integer pair score \(S\), write
\[
r(S)
=
\#\{U\in A^2:T(U)=S\}.
\]

The binary cubic two-sum theorem gives:

- for every nonexceptional exact score,
  \[
  r(S)\le M^{o(1)};
  \]
- there is at most one exceptional exact score \(S_*\), with
  \[
  r(S_*)\le n\,M^{o(1)}.
  \]

Also
\[
\sum_Sr(S)=n^2.
\]

Therefore
\[
\begin{aligned}
\sum_Sr(S)^2
&\le
r(S_*)^2
+
\left(\max_{S\ne S_*}r(S)\right)
\sum_{S\ne S_*}r(S)\\
&\le
n^{2+o(1)}
+
M^{o(1)}n^2\\
&=
\boxed{
n^{2+o(1)}.
}
\end{aligned}
\tag{6}
\]

This is the exact pair-score diagonal energy.

## 4. Diagonal contribution over the prime pool

If
\[
T(U)=T(V),
\]
then every prime in \(\mathcal P\) divides the zero difference.

Hence the diagonal part of (4) is
\[
|\mathcal P|
\sum_Sr(S)^2.
\]

Using
\[
|\mathcal P|\le n^{2+o(1)}
\]
and (6),
\[
\boxed{
|\mathcal P|
\sum_Sr(S)^2
\le
n^{4+o(1)}.
}
\tag{7}
\]

Combining (5) and (7) proves (2).

## 5. Typical-prime scale is forced on average

For a critical pool of size
\[
|\mathcal P|=n^{2+o(1)},
\]
equation (2) gives
\[
\boxed{
\frac1{|\mathcal P|}
\sum_{p\in\mathcal P}V_p
\le
n^{2+o(1)}.
}
\tag{8}
\]

Thus C02's “typical critical prime” hypothesis
\[
V_p\le n^{2+o(1)}
\]
is not an arbitrary regularity assumption: it is exactly the average scale
forced by the exact integer pair-score divisor budget.

## 6. Sparse nontypical primes

For fixed \(\eta>0\), Markov gives
\[
n^{2+\eta}
\#\{p:V_p\ge n^{2+\eta}\}
\le
\sum_pV_p.
\]

Using (2),
\[
\boxed{
\#\{p:V_p\ge n^{2+\eta}\}
\le
n^{2-\eta+o(1)}.
}
\tag{9}
\]

More generally, for dyadic
\[
V_p\asymp n^{2+\eta},
\]
the number of primes in that bin is
\[
\boxed{
\ll n^{2-\eta+o(1)}.
}
\tag{10}
\]

This is the natural prime-count compensation for a nontypical pair-score
second moment.

## 7. Interaction with C02 fixed-level closure

C02 proves at one exact nonzero level and row dyadics \(G,G'\):
\[
\boxed{
\mathcal E_{p,t}(G,G')
\ll
n^{-8+o(1)}
\frac{V_p^3}{(GG')^2}.
}
\tag{11}
\]

For \(V_p\le n^{2+o(1)}\), this is already
\[
n^{-2+o(1)}.
\]

Checkpoint 83 says primes violating that typical scale by \(n^\eta\) form
only an
\[
n^{-\eta+o(1)}
\]
fraction of the critical pool.

Therefore the remaining fixed-level prime problem is now a precise
high-moment question:

> can the cubic dependence \(V_p^3\) in (11) be reduced, or can the sparse
> exceptional-prime count (10) be combined with the original first-prime
> assignment/weight so that one power of the \(V_p\) excess is paid by prime
> sparsity?

The first moment alone does not justify summing \(V_p^3\) by absolute values.

## 8. Why this is normalization-safe

No residue-plane state weight is changed.

Equation (2) is a pure positive support identity on the genuine ordered
pair-score population.

The original scalar/conditional row factors enter only later in C02's
fixed-level estimate (11).

Thus checkpoint 83 does not replace
\[
1/N_g
\]
by
\[
1/d_C
\]
and does not create a new prime projector.

## 9. Exact successor

There are now two legitimate routes for the sparse nontypical primes.

### Route A — reduce the \(V_p^3\) dependence

Use CP81/CP82's fixed-row translated-hyperbola theorem to replace the
Cartesian fixed-plane collision inside the broad \(V_p\) cells.  A bound
quadratic rather than cubic in \(V_p\) would combine with (2) much more
efficiently.

### Route B — exploit first-prime assignment

The heavy scalar inverse assigns each physical collision only
\(O_P(1)\) genuine first primes in the critical band.

Use that assignment before summing the nontypical-prime bins.  The prime
count (10) should then be compared with the actual marked mass rather than a
worst-case per-prime upper.

No additional “typical-prime” assumption is needed.
