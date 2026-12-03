# C01 checkpoint 19 — character averaging turns the sparse Jacobi \(C_4\) mask into a rooted \(n^{1+o(1)}\) holonomy count

**Status: PROVED sparse-support averaged fourth-trace theorem. Scalar eighth remains OPEN.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

The equal-voltage theta program has already proved:

1. on every native edge, the Jacobi phase is
   \[
   k_\chi(d)=\chi(R(d)),
   \qquad
   R(d)=\frac{2d+1}{d(d+1)};
   \]
2. the only complete algebraic identity branch of every even trace is the
   two-level potential collapse;
3. a fixed exact edge voltage \(d\) has graph degree \(M^{o(1)}\) on one
   fixed nonzero exact level \(t\), so that identity branch cannot support
   the polynomial theta.

The remaining problem was that the actual fourth-coordinate set is sparse,
so a complete Weil sum cannot simply be restricted to it.

This checkpoint gives a different way to use the multiplicative characters:

> average the fourth trace over the full multiplicative-character group
> **before** estimating the sparse support.

Character orthogonality keeps only physical rectangles whose Jacobi
holonomy is exactly \(1\).  Such rectangles have a new rooted bound:
\[
\boxed{
\text{every physical edge lies in at most }n^{1+o(1)}
\text{ holonomy-one }C_4\text{'s}.
}
\]

Thus
\[
\boxed{
\frac1{p-1}\sum_{\chi\ne1}
\|M_\chi\|_{S_4}^4
\ll
m\,n^{1+o(1)}
}
\]
for the unweighted physical mask with \(m\) edges, and the same statement
holds on every dyadic amplitude block after multiplying by the fourth
power of the block amplitude.

This does **not** yet close C01: the original lower-bound chain still has
to retain the character average to this trace level.  But it removes the
"arbitrary sparse fourth-coordinate subset" obstruction for the averaged
character problem.

## 1. A useful Möbius normal form

Put
\[
u=\frac d{d+1}.
\]
Then
\[
d=\frac u{1-u}
\]
and a direct calculation gives
\[
\boxed{
R(d)=u^{-1}-u.
}
\tag{1}
\]

For the canonical slope
\[
\alpha=1+d^{-1},
\]
one has
\[
u=\alpha^{-1},
\qquad
R(d)=\alpha-\alpha^{-1}.
\tag{2}
\]

So the equal-voltage Jacobi kernel is literally the canonical cofactor
phase already appearing in B01/C01, written in the graph-potential
difference coordinate.

There is also a cross-ratio form.  Define
\[
\operatorname{CR}_s(a,b;c,d)
=
\frac{(c-a+s)(d-b+s)}
     {(c-b+s)(d-a+s)}.
\]
Since
\[
R(z)=2\,\frac{z+\frac12}{z(z+1)},
\]
the rectangle holonomy is
\[
\boxed{
\frac{R(c-a)R(d-b)}
     {R(c-b)R(d-a)}
=
\frac{\operatorname{CR}_{1/2}(a,b;c,d)}
     {\operatorname{CR}_{0}(a,b;c,d)
      \operatorname{CR}_{1}(a,b;c,d)}.
}
\tag{3}
\]

This is an exact algebraic bridge between the Jacobi phase and ordinary
cross ratios.

## 2. Exact factorization of the holonomy-one equation

Away from the bounded pole/zero set of \(R\), put
\[
H(a,b;c,d)
=
\frac{R(c-a)R(d-b)}
     {R(c-b)R(d-a)}.
\]

Clearing denominators in
\[
H(a,b;c,d)=1
\]
gives
\[
\boxed{
(a-b)(c-d)\,Q(a,b,c,d)=0,
}
\tag{4}
\]
up to an irrelevant nonzero scalar sign.

The residual polynomial \(Q\) has total degree \(4\), but crucially
\[
\boxed{
\deg_d Q\le2.
}
\tag{5}
\]

A compact translation-invariant form is obtained from
\[
x=a-b,\qquad
y=c-d,\qquad
u=1+c+d-a-b.
\]
Then
\[
\boxed{
4Q
=
u^4-2u^2x^2-2u^2y^2+4u^2
+x^4-2x^2y^2+y^4-1.
}
\tag{6}
\]
Equivalently,
\[
4Q
=
\bigl(u^2-(x+y)^2\bigr)
\bigl(u^2-(x-y)^2\bigr)
+4u^2-1.
\tag{7}
\]

Although (6) looks quartic, \(u\) and \(y\) are affine functions of \(d\)
with opposite slopes, and the cubic/quartic terms cancel; (5) follows.

Checkpoint 16 already proves that for
\[
a\ne b
\]
the rational function
\[
d\longmapsto H(a,b;c,d)
\]
is not identically \(1\).  Therefore the polynomial in (5) is not the
zero polynomial on the clean branch.  Hence:
\[
\boxed{
a\ne b,\quad c\ne d,\quad H=1
\Longrightarrow
d\text{ belongs to a menu of at most two values}
}
\tag{8}
\]
once \(a,b,c\) are fixed.

## 3. Fixed potential values have subpower neighbor fibres

Work inside one fixed nonzero exact level \(t\) of the A05 role-separated
simple physical graph, and inside an equal-arm-voltage theta so that the
vertex potential \(F\) is defined.

For an edge
\[
L\!-\!R
\]
its exact B04 voltage is
\[
F(R)-F(L).
\]

The fixed-voltage divisor theorem gives
\[
\Delta(G_{t,d_0})\le M^{o(1)}
\tag{9}
\]
for every exact rational voltage \(d_0\).

Therefore for one fixed graph vertex \(L\) and one prescribed potential
value \(z\),
\[
\boxed{
\#\{R\sim L:F(R)=z\}\le M^{o(1)}.
}
\tag{10}
\]
Indeed every such edge has the same exact voltage \(z-F(L)\).

The symmetric statement holds with left and right interchanged.

This is the physical input missing from the complete-field character sum:
the potential map need not be globally injective, but it is
**subpower-to-one on every one-vertex neighborhood**.

## 4. Rooted holonomy-one \(C_4\) theorem

Fix one physical edge
\[
e_0=L_1R_1,
\qquad
a=F(L_1),\quad c=F(R_1).
\]

Count ordered physical rectangles
\[
L_1-R_1-L_2-R_2-L_1
\]
whose Jacobi holonomy is \(1\).  Put
\[
b=F(L_2),\qquad d=F(R_2).
\]

There are three cases.

### 4.1 Left potential collision: \(a=b\)

By (10), among neighbors of the fixed right vertex \(R_1\), only
\[
M^{o(1)}
\]
choices of \(L_2\) have
\[
F(L_2)=a.
\]
For each one, there are at most \(n\) possible graph roots \(R_2\).
Thus this branch contributes
\[
nM^{o(1)}.
\tag{11}
\]

### 4.2 Right potential collision: \(c=d\)

Symmetrically, there are only
\[
M^{o(1)}
\]
possible \(R_2\) adjacent to \(L_1\) with
\[
F(R_2)=c,
\]
and then at most \(n\) possible \(L_2\).  Again:
\[
nM^{o(1)}.
\tag{12}
\]

### 4.3 Clean off-diagonal potentials

Assume
\[
a\ne b,\qquad c\ne d.
\]

Choose \(L_2\), a neighbor of \(R_1\).  There are at most \(n\) graph-root
choices.

Now \(a,b,c\) are fixed.  By (8), holonomy one allows at most two values
of
\[
d=F(R_2).
\]
For each such \(d\), equation (10) gives only
\[
M^{o(1)}
\]
neighbors \(R_2\) of the fixed \(L_1\) with that potential.

The final incidence
\[
L_2R_2\in E
\]
only deletes candidates.  Hence this branch also contributes
\[
2nM^{o(1)}.
\tag{13}
\]

Combining:
\[
\boxed{
N_{H=1}(e_0)
\le
nM^{o(1)}
=
n^{1+o(1)}.
}
\tag{14}
\]

The same bound includes the degenerate/backtracking trace rectangles:
after fixing \(e_0\), either repeated left or repeated right endpoint leaves
at most \(n\) choices.

Thus if the physical theta subgraph has \(m\) edges,
\[
\boxed{
N_{H=1}^{(4)}
\ll
m\,n^{1+o(1)}.
}
\tag{15}
\]

No completeness of the potential-coordinate set is used.

## 5. Character-averaged fourth trace

For every multiplicative character \(\chi\) modulo \(p\), define
\[
M_\chi(L,R)
=
1_{LR\in E}\,
\chi(R(F(R)-F(L))),
\tag{16}
\]
with the clean singular edges already deleted.

Then
\[
\|M_\chi\|_{S_4}^4
=
\operatorname{tr}\bigl((M_\chi M_\chi^*)^2\bigr)
\tag{17}
\]
is the sum over ordered physical trace rectangles of
\[
\chi(H).
\]

Sum (17) over the full character group.  Multiplicative orthogonality gives
\[
\sum_{\chi}\chi(H)
=
(p-1)1_{\{H=1\}}.
\]
Therefore
\[
\boxed{
\frac1{p-1}
\sum_{\chi}
\|M_\chi\|_{S_4}^4
=
N_{H=1}^{(4)}
\ll
m\,n^{1+o(1)}.
}
\tag{18}
\]

For the nonprincipal characters alone, the principal trace is nonnegative,
so
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
\|M_\chi\|_{S_4}^4
\le
m\,n^{1+o(1)}.
}
\tag{19}
\]

Since
\[
\|M_\chi\|_{\rm op}\le\|M_\chi\|_{S_4},
\]
the same upper holds for the averaged fourth power of the operator norm:
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
\|M_\chi\|_{\rm op}^4
\ll
m\,n^{1+o(1)}.
}
\tag{20}
\]

This is a genuine sparse-mask theorem; no arbitrary-set incomplete
character-sum estimate is invoked.

## 6. Dyadic amplitudes / row weights

If on one dyadic physical block the positive edge amplitude satisfies
\[
0\le A_{LR}\le \alpha,
\]
replace (16) by
\[
M_\chi(L,R)
=
A_{LR}\chi(R(F(R)-F(L))).
\]

Every fourth-trace rectangle has amplitude product at most
\[
\alpha^4.
\]
Hence
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
\|M_\chi\|_{S_4}^4
\ll
\alpha^4\,m\,n^{1+o(1)}.
}
\tag{21}
\]

Thus the theorem is compatible with the original row-normalized
\(1/(N_gN_h)\) amplitudes after the standard \(O(\log n)\) dyadic
decomposition; no unweighted replacement of the full problem is required.

A sharper fully weighted version may be possible, but (21) is already the
correct first interface.

## 7. Why this bypasses the previous restriction barrier

Checkpoint 16 asked for cancellation on an arbitrary sparse set of fourth
coordinates.  Generic trace-function estimates indeed do not improve at
the critical square-root threshold for arbitrary supports.

Equation (18) takes a different route:

- do **not** estimate one incomplete character sum;
- retain the multiplicative-character family;
- average the fourth trace over characters;
- convert the phase problem to the exact algebraic condition \(H=1\);
- use fixed-voltage physical thinness to count those rectangles.

The sparse mask is handled by its physical one-vertex fibres rather than by
ambient equidistribution.

## 8. Remaining integration question

This checkpoint does not by itself prove that a fixed nonprincipal
\(\chi\) has small norm.  A small exceptional set of characters may still
have large fourth trace.

Therefore the highest-value successor is now an exact ledger question:

> Does the A01/A03 lower-bound/Mellin inversion require a uniform bound for
> every nonprincipal character, or only an \(L^2/L^4\) average over the
> character family?

If an averaged character norm is sufficient, (19)--(21) remove the sparse
physical restriction obstruction on the equal-voltage theta.

If the proof has already pigeonholed a single \(\chi\), one needs one more
step: show that a large exceptional character forces many
holonomy-one rectangles (via a higher moment or amplification), and then
apply (14).

No global STATUS.md or HANDOFF.md edit is made.
