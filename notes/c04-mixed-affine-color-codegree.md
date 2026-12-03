# C04 checkpoint 21 — mixed affine-color codegree and the unique parallel-parabola degeneracy

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED two-color mixed-codegree theorem on the nonneutral natural-coordinate branch. Scalar eighth remains OPEN.

Checkpoint 20 handled one fixed nonneutral affine-center color
\[
c=(z,\eta),\qquad \eta\ne0,
\]
where
\[
z=\Delta\Tau,\qquad
\eta=\Theta_{\mathbf Q}-\Delta C_+.
\]
The remaining C01/C04 interface is coherence between different colors.

This checkpoint proves that **one fixed pair of different colors cannot hide a large mixed common-neighbor fibre**.

Let
\[
c=(z,\eta),\qquad c'=(z',\eta'),\qquad c\ne c',\qquad \eta\eta'\ne0.
\]
For two same-level source records \(q,q'\), every common physical target of
\[
q\xrightarrow{\,c\,}r,\qquad
q'\xrightarrow{\,c'\,}r
\]
lies in a fibre of size at most \(24\), except for one explicit parallel-parabola degeneracy:
\[
\boxed{
\eta=\eta',\qquad k(q)=k(q').
}
\]
For fixed \(q,c,c'\), even that degenerate source cluster contains at most \(12\) physical \(q'\)'s.

Thus, after collapsing constant source clusters, the mixed graph of any two fixed different colors is uniformly \(K_{2,25}\)-free in the common-target direction, with the only failure absorbed by a source cluster of size at most \(12\). The reverse statement holds as well.

The point is not that two fixed colors can close the global problem by themselves; triangle inequality already makes finitely many colors harmless. The point is sharper:

> any remaining fixed-power beta-zero obstruction must be genuinely **many-color**. It cannot be concentrated in one color pair through a hidden algebraic common-neighbor family.

This is the exact mixed-color analogue of checkpoint 20's fixed-color \(K_{2,13}\) theorem.

---

## 1. Natural-coordinate edge equation

Fix one exact scalar level
\[
D.
\]

Write a physical record in A02 natural coordinates as
\[
q=(\Sigma,h,\Tau,k).
\]

For one nonneutral color
\[
c=(z,\eta),\qquad \eta\ne0,
\]
checkpoint 19 gives
\[
\eta
=
\frac{3\big((\Delta k)^2-z^2\big)}
{8\Delta\Sigma}.
\]

Put
\[
\alpha:=\frac{8\eta}{3}\ne0.
\]

An edge
\[
q_0\to q_1
\]
of color \(c\) therefore satisfies
\[
\boxed{
\Tau_1-\Tau_0=z
}
\tag{1}
\]
and
\[
\boxed{
(k_1-k_0)^2-\alpha(\Sigma_1-\Sigma_0)=z^2.
}
\tag{2}
\]

For a second color
\[
c'=(z',\eta'),
\qquad
\alpha'=\frac{8\eta'}3\ne0,
\]
the corresponding equations are
\[
\Tau_1-\Tau_0'=z',
\tag{3}
\]
\[
(k_1-k_0')^2-\alpha'(\Sigma_1-\Sigma_0')=z'^2.
\tag{4}
\]

---

## 2. Common target for two fixed colors

Take two source records
\[
q=(S,h,T,K),\qquad
q'=(S',h',T',K')
\]
on the same exact level \(D\).

Suppose a physical target
\[
r=(X,H,Y,L)
\]
satisfies
\[
q\xrightarrow{c}r,\qquad q'\xrightarrow{c'}r.
\]

Equation (1)/(3) first forces
\[
\boxed{
Y=T+z=T'+z'.
}
\tag{5}
\]

Hence if (5) fails, there is no common target.

Assume (5).

The two parabola equations are
\[
(L-K)^2-\alpha(X-S)=z^2,
\tag{6}
\]
\[
(L-K')^2-\alpha'(X-S')=z'^2.
\tag{7}
\]

Subtracting gives the exact linear relation
\[
\boxed{
2(K'-K)L
+(\alpha'-\alpha)X
+
K^2-K'^2
+\alpha S-\alpha'S'
=
z^2-z'^2.
}
\tag{8}
\]

This identity is the mixed-color rigidity.

---

## 3. Nondegenerate source pair: at most two target natural triples

Assume
\[
\boxed{
(K,\alpha)\ne(K',\alpha').
}
\tag{9}
\]

Then (8) is a nonzero affine linear equation in \((L,X)\).

Because \(\alpha\ne0\), equation (6) gives
\[
X
=
S+\frac{(L-K)^2-z^2}{\alpha}.
\tag{10}
\]

Insert (10) into (8). The result is a polynomial in \(L\) of degree at most \(2\).

It cannot vanish identically:

- if \(\alpha'\ne\alpha\), the \(L^2\)-coefficient is nonzero;
- if \(\alpha'=\alpha\), then (9) gives \(K'\ne K\), so the \(L\)-coefficient is nonzero.

Therefore
\[
\boxed{
\#\{(X,L)\}\le2.
}
\tag{11}
\]

For every such \((X,L)\), the target square-sum coordinate \(Y\) is already fixed by (5).

The exact scalar level identity is
\[
8D
=
-H^3
-3HX^2
+6HY
+6LX
+8\kappa H.
\tag{12}
\]

For fixed
\[
(D,X,Y,L)
\]
this is a genuine cubic in \(H\), so
\[
\boxed{
\#\{H\}\le3.
}
\tag{13}
\]

A02's natural-coordinate lift theorem gives at most four ordered physical records for one
\[
(X,H,Y,L).
\]

Combining (11)--(13),
\[
\boxed{
\#\bigl(N_c(q)\cap N_{c'}(q')\bigr)\le 2\cdot3\cdot4=24
}
\tag{14}
\]
whenever (9) holds.

No genericity, divisor estimate or asymptotic input is used.

---

## 4. The only algebraic degeneracy

The linear relation (8) can lose both variable coefficients only if
\[
K'=K,
\qquad
\alpha'=\alpha.
\tag{15}
\]

Since
\[
\alpha=\frac{8\eta}{3},
\]
this is exactly
\[
\boxed{
k(q')=k(q),
\qquad
\eta'=\eta.
}
\tag{16}
\]

If the colors are different,
\[
c\ne c',
\]
then on the degenerate branch necessarily
\[
\boxed{
z'\ne z.
}
\tag{17}
\]

Thus cross-\(\eta\) color pairs have **no** algebraic common-target degeneracy at all.

Only same-\(\eta\), different-\(z\) colors can produce coincident target parabolas.

---

## 5. Compatibility equations on the degenerate branch

Assume (16)--(17).

Equation (5) gives
\[
\boxed{
T'
=
T+z-z'.
}
\tag{18}
\]

With \(K'=K\) and \(\alpha'=\alpha\), equations (6)--(7) have identical variable part. They are compatible iff
\[
\boxed{
\alpha(S-S')
=
z^2-z'^2.
}
\tag{19}
\]

Hence, for fixed
\[
q,\ c,\ c',
\]
the source natural triple of every degenerate \(q'\) is completely fixed:
\[
\boxed{
k(q')=K,
}
\tag{20}
\]
\[
\boxed{
\Tau(q')=T+z-z',
}
\tag{21}
\]
\[
\boxed{
\Sigma(q')
=
S-\frac{z^2-z'^2}{\alpha}.
}
\tag{22}
\]

The remaining source defect \(h'\) satisfies the exact level cubic
\[
8D
=
-h'^3
-3h'\Sigma(q')^2
+6h'\Tau(q')
+6K\Sigma(q')
+8\kappa h'.
\tag{23}
\]

Thus there are at most three \(h'\)'s and at most four physical lifts for each.

Therefore
\[
\boxed{
q,c,c'\text{ fixed}
\Longrightarrow
\#\{q'\text{ in the degenerate source cluster}\}\le12.
}
\tag{24}
\]

By symmetry the reverse degree is also at most \(12\).

So the only way the common-target set itself can be large is attached to a **constant-size source cluster**.

---

## 6. Mixed \(K_{2,25}\) formulation

For one fixed ordered pair of different nonneutral colors
\[
(c,c'),
\]
collapse the degenerate source relation (16),(18),(19) into source clusters.

Equation (24) shows every such cluster has size at most \(12\).

For two source classes not identified by that collapse, (14) gives at most \(24\) common physical targets.

Hence the mixed two-color graph is
\[
\boxed{
K_{2,25}\text{-free after collapsing source clusters of size }\le12.
}
\tag{25}
\]

Reverse all edges. Since
\[
(z,\eta)\mapsto(-z,-\eta),
\]
the same theorem applies to common physical sources after collapsing target clusters of size at most \(12\).

---

## 7. Weighted mixed-Gram consequence for one fixed color pair

Let
\[
A_c,\ A_{c'}
\]
be arbitrary complex physical matrices supported on the two color graphs, with the true square-root majorant form
\[
|A_c(q,r)|\le\sqrt{b_qb_r},
\qquad
|A_{c'}(q,r)|\le\sqrt{b_qb_r},
\tag{26}
\]
where
\[
0\le b_q\le\beta,
\qquad
\mu:=\sum_qb_q.
\tag{27}
\]

Put
\[
H_c=\sum_{q\to r\in E_c}b_qb_r,
\qquad
H_{c'}=\sum_{q\to r\in E_{c'}}b_qb_r.
\tag{28}
\]

Expand
\[
\|A_cA_{c'}^*\|_{S_2}^2
=
\sum_{q,q'}
\left|
\sum_r
A_c(q,r)\overline{A_{c'}(q',r)}
\right|^2.
\tag{29}
\]

### Nondegenerate source pairs

By (14), there are at most \(24\) common targets.

Hence
\[
\left|
\sum_r
A_c(q,r)\overline{A_{c'}(q',r)}
\right|^2
\le
24^2\beta^2 b_qb_{q'}.
\tag{30}
\]

Summing,
\[
\boxed{
\mathcal T_{\rm nondeg}
\le
576\,\beta^2\mu^2.
}
\tag{31}
\]

### Degenerate source pairs

For a degenerate pair use only row Cauchy:
\[
|\langle A_c(q,\cdot),A_{c'}(q',\cdot)\rangle|^2
\le
R_c(q)R_{c'}(q'),
\tag{32}
\]
where
\[
R_c(q)=\sum_r|A_c(q,r)|^2.
\]

By (26),
\[
R_{c'}(q')\le b_{q'}\mu\le\beta\mu.
\tag{33}
\]

For each \(q\), equation (24) gives at most \(12\) degenerate \(q'\)'s. Therefore
\[
\begin{aligned}
\mathcal T_{\rm deg}
&\le
\sum_q
R_c(q)
\sum_{q'\in\mathcal D(q)}R_{c'}(q')
\\
&\le
12\beta\mu
\sum_qR_c(q)
\\
&=
\boxed{
12\beta\mu H_c.
}
\end{aligned}
\tag{34}
\]

By reverse symmetry one may replace \(H_c\) by \(H_{c'}\), hence
\[
\boxed{
\mathcal T_{\rm deg}
\le
12\beta\mu\min(H_c,H_{c'}).
}
\tag{35}
\]

Combining,
\[
\boxed{
\|A_cA_{c'}^*\|_{S_2}^2
\le
12\beta\mu\min(H_c,H_{c'})
+
576\beta^2\mu^2.
}
\tag{36}
\]

At the genuine conditional atom scale
\[
\beta=n^{-2},
\qquad
\mu\le1,
\qquad
H_c,H_{c'}\le\mu^2,
\]
this is
\[
\boxed{
\|A_cA_{c'}^*\|_{S_2}^2
\ll
n^{-2+o(1)}\mu^3.
}
\tag{37}
\]

Thus one fixed pair of distinct colors is already at the natural fourth-trace scale, including the parallel-parabola degeneracy.

---

## 8. What this removes

Checkpoint 20 + C01's weighted bucket closure pay the same-color fourth trace.

Checkpoint 21 now pays one **fixed different-color pair** in mixed Gram norm.

Therefore no fixed-power obstruction can be supported on:

- one affine-center color;
- finitely many colors;
- one exceptional pair of different colors;
- one large common-target fibre hidden inside a fixed color pair.

Any surviving obstruction must use a genuinely growing family of colors and exploit coherence **across many color pairs**.

The unique local degeneracy responsible for possible large common-target sets has been identified exactly:
\[
\boxed{
\eta=\eta',
\quad
k(q)=k(q'),
\quad
\Tau'-\Tau=z-z',
\quad
\frac{8\eta}{3}(\Sigma-\Sigma')=z^2-z'^2.
}
\tag{38}
\]

That degeneracy has constant source multiplicity for every fixed color pair.

---

## 9. Exact successor

Do **not** try another fixed-color or fixed-color-pair theorem.

The next target is a many-color square-function statement.

The algebra above gives the correct split:

1. **cross-\(\eta\) interactions:** no parallel-parabola degeneracy is possible;
2. **same-\(\eta\), different-\(z\) interactions:** the only bad source pairs lie on the explicit parabola (38).

The highest-value successor is therefore:

> sum the mixed Gram over a growing color family without triangle inequality, treating cross-\(\eta\) pairs by the nondegenerate codegree and same-\(\eta\) pairs by the explicit source-parabola relation (38). If the latter aggregate is still power-large, feed that parabola into C02's row-anchored joint \((J,\tau)\) theorem or C01's natural-potential-line/cofactor phase machinery.

This is now a concrete algebraic aggregation problem; there is no remaining hidden two-color fibre.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
