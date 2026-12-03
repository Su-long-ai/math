# C01 checkpoint 11 — rank-one anti-diagonal refactor removes the local fan, leaving exactly one global \(n\)

**Status: PROVED rank-one local operator bound + normalization audit.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

This checkpoint revisits the small-row reverse fan without replacing the
actual physical coefficient by an arbitrary outer-endpoint vector.

The outcome is important but not a scalar-eighth closure:

> the apparent \(n/(GH)\) fixed-\(V\) fan is an artefact of gluing the two
> alternate outer pair vertices too early.  For the actual rank-one
> coefficient, the two moving pair vertices form a bounded-degree exact
> anti-diagonal operator and the local fan costs only \(M^{o(1)}\).
>
> After summing all compressed inner endpoints, however, the resulting
> positive norm is only \(O(n^{o(1)})\) in the \(\ell^2\)-normalised-root
> convention.  The target is \(n^{-1+o(1)}\).  Thus exactly one global
> power of \(n\) remains.

This is consistent with C03's normalization ledger and does not reinsert
an extra \(n^{-4}\).

## 1. Alternate pair variables and exact factorization

For one endpoint-disjoint covariance atom write
\[
V_0=(y,x'),\qquad V_1=(v',u),
\]
\[
U_0=(x,y'),\qquad U_1=(u',v).
\]
Then
\[
T(U_0)-T(V_0)=t,
\qquad
T(U_1)-T(V_1)=-t,
\tag{1}
\]
and hence
\[
T(U_0)+T(U_1)=T(V_0)+T(V_1)=:C.
\tag{2}
\]

With \(\ell^2\)-normalised root coefficients
\[
w_x=u_x/\sqrt n,\qquad \sum_x|w_x|^2\le1,
\]
put
\[
B(a,b)=w_aw_b
\]
(the harmless exact Fourier pair-score phase may be included as a unit
factor).

The physical eight-root coefficient factors exactly:
\[
\boxed{
B(U_0)B(U_1)\,
\overline{B(V_0)B(V_1)}.
}
\tag{3}
\]

The original conditional row weight also factors:
\[
\boxed{
\frac1{N_gN_h}
=
\frac1{N_g}\frac1{N_h},
}
\tag{4}
\]
where \(g\) belongs to the transition \(U_0\leftrightarrow V_0\) and
\(h\) to \(U_1\leftrightarrow V_1\).

Thus after fixing the compressed inner endpoint
\[
V=(V_0,V_1),
\]
the two moving pair vertices should be kept separate.

## 2. Exact anti-diagonal graph has subpower degree on both sides

Fix \(V_0,V_1\).

For one \(U_0\), equation (1) fixes the exact level
\[
t=T(U_0)-T(V_0).
\]
Then every compatible \(U_1\) satisfies the exact pair-score equation
\[
T(U_1)=T(V_1)-t.
\tag{5}
\]

The positive cubic two-sum fibre theorem gives uniformly
\[
\boxed{
\#\{U_1\in A^2:T(U_1)=m\}
\le D,\qquad D=M^{o(1)}.
}
\tag{6}
\]
The same argument with the two sides reversed gives degree at most \(D\)
from \(U_1\) to \(U_0\).

Therefore the bipartite support
\[
\Gamma_V
=
\{(U_0,U_1):T(U_0)+T(U_1)=C\}
\]
has maximum degree at most \(D\) on both sides.

Every genuine-prime selector, row inequality \(g\ne h\), endpoint
disjointness condition, orientation label, or generic B09/A02 deletion
only removes edges.  Hence any matrix supported on the retained
\(\Gamma_V\), with entries of modulus at most one, obeys the Schur bound
\[
\boxed{
\|K_V\|_{\ell^2(U_1)\to\ell^2(U_0)}
\le D.
}
\tag{7}
\]

This is the rank-one version of the fixed-\(t\) fibre fact.  Crucially it
does **not** duplicate the fixed endpoint \(V\) once for every \(t\);
the exact \(t\) is an internal edge-matching coordinate between the two
moving pair variables.

## 3. Fixed-\(V\) covariance costs only \(M^{o(1)}\)

Define
\[
F_{V_0}(U_0)
=
1_{\rm retained}
\frac{B(U_0)}{N_{g(U_0,V_0)}},
\]
\[
G_{V_1}(U_1)
=
1_{\rm retained}
\frac{B(U_1)}{N_{h(U_1,V_1)}}.
\tag{8}
\]

For the original physical covariance coefficient, before introducing any
auxiliary B09 phase expansion, the fixed-\(V\) inner sum is a bilinear
form supported on \(\Gamma_V\).  By (7),
\[
\boxed{
\left|
\sum_{(U_0,U_1)\in\Gamma_V}
F_{V_0}(U_0)G_{V_1}(U_1)
\right|
\le
D\,
\|F_{V_0}\|_2
\|G_{V_1}\|_2.
}
\tag{9}
\]

Thus the \(n/(GH)\) positive reverse-degree bound from checkpoint 05 is
not the correct local cost for the actual rank-one physical coefficient.
That bound is needed only after replacing the pair
\((U_0,U_1)\) by an arbitrary glued outer vector.

Checkpoint 07 is not contradicted: exact-\(t\) direct summation fails for
**arbitrary** glued outer coefficients.  Equation (9) uses the additional
physical tensor factorization (3) before the gluing.

## 4. Global summation and the exact remaining norm

Summing (9) over \(V_0,V_1\) and retaining the inner factor from (3) gives
\[
|\mathcal Z|
\le
D
\left(
\sum_V |B(V)|\,\|F_V\|_2
\right)^2
\tag{10}
\]
(up to the fixed orientation split; the two sides are symmetric).

Since
\[
\sum_{V\in A^2}|B(V)|^2
=
\left(\sum_x|w_x|^2\right)^2
\le1,
\tag{11}
\]
Cauchy yields
\[
\boxed{
|\mathcal Z|
\le
D\,\mathcal E,
\qquad
\mathcal E
:=
\sum_V\|F_V\|_2^2.
}
\tag{12}
\]

The remaining positive energy is exactly
\[
\boxed{
\mathcal E
=
\sum_{\substack{(U,V)\ {\rm retained}}}
\frac{|B(U)|^2}{N_{g(U,V)}^2}.
}
\tag{13}
\]

This is now a one-transition global row/prime aggregation object.  The
local all-\(t\) fan has disappeared.

## 5. Why the elementary bound is \(O(1)\), not \(O(n^{-1})\)

Regroup (13) by the original score row \(g\).  Under the alternate
dictionary
\[
U=(x,y'),\qquad V=(y,x'),
\]
an ordered transition corresponds to two original chords
\[
(x,y),\qquad(x',y')
\]
in the same row \(g\).

Ignoring only restrictions that can decrease the sum,
\[
\mathcal E_g
\le
\frac1{N_g^2}
\left(
\sum_{(x,y)\in\mathcal R_g}|w_x|^2
\right)
\left(
\sum_{(x',y')\in\mathcal R_g}|w_{y'}|^2
\right).
\tag{14}
\]

On the injective first-prime core, one score row is a partial permutation:
each root occurs at most once in either endpoint role.  Therefore
\[
\sum_{(x,y)\in\mathcal R_g}|w_x|^2\le1,
\qquad
\sum_{(x,y)\in\mathcal R_g}|w_y|^2\le1.
\tag{15}
\]

Using also the physical bound
\[
|w_x|^2\le n^{-1},
\]
one has the sharper rowwise estimate
\[
\sum_{(x,y)\in\mathcal R_g}|w_x|^2
\le \frac{N_g}{n},
\qquad
\sum_{(x,y)\in\mathcal R_g}|w_y|^2
\le \frac{N_g}{n}.
\tag{16}
\]
Hence
\[
\boxed{
\mathcal E_g\le n^{-2}.
}
\tag{17}
\]

There may be \(n^{2+o(1)}\) nonempty first-prime score rows, so this gives
only
\[
\boxed{
\mathcal E\le n^{o(1)}.
}
\tag{18}
\]

Consequently (12) gives
\[
|\mathcal Z|\le n^{o(1)},
\tag{19}
\]
whereas C03's ledger requires
\[
\boxed{
|\mathcal Z|\le n^{-1+o(1)}
}
\tag{20}
\]
in the \(\ell^2\)-normalised-root convention.

No further outer \(n^{-4}\) may be multiplied into (19); it is already
absorbed by the \(w\)'s.

## 6. Meaning of the remaining power

The local linear fan is now paid.  The missing factor is entirely global:

\[
\boxed{
\mathcal E
\stackrel{?}{\ll}
n^{-1+o(1)}.
}
\tag{21}
\]

But (17) alone only pays \(n^{-2}\) per row and allows \(n^2\) rows.
Therefore another local fibre theorem cannot supply (21).

The saving must come from one of:

1. genuine first-prime/row orthogonality before the positive collapse in
   (13);
2. a signed transform in the canonical phase/lift coordinates;
3. a theorem showing that only \(n^{1+o(1)}\) rows can contribute
   coherently to the rank-one endpoint vector.

This is the same missing one-prime factor isolated independently by A01's
rich-fan large sieve.

## 7. Impact

**IMPROVED.**  The fixed-\(V\) fan no longer requires the pointwise Schur
condition \(D(V)=M^{o(1)}\).  For the actual physical rank-one coefficient,
the exact anti-diagonal pair-score graph already has subpower operator norm.

**NOT CLOSED.**  Positive summation of the resulting one-transition energy
over all score rows gives \(O(1)\), one full factor \(n\) above the target.

**NEXT.**  Do not spend further effort reducing the fixed-\(V\) exact
level fibre.  Attack (21) before absolute values, using the true
first-prime row label and either:

- the A01 one-anchor prime-colour large sieve;
- the B09 cofactor-phase partial permutation; or
- the canonical B01 phase/first-lift code.

The required gain is now exactly \(n^{1-o(1)}\) in squared norm.
