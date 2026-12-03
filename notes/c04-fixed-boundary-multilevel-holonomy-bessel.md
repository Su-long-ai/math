# C04 checkpoint 31 — fixed boundary + fixed nonzero multi-level holonomy has constant closing fibre

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED fixed-boundary aggregate monodromy fibre + weighted Bessel form. Scalar eighth remains OPEN.

C03 checkpoint 22 identifies the exact live successor on the non-coboundary branch:

> bound physical clean role-switched triangles with one fixed boundary root and one fixed nonzero multi-level B04 holonomy.

C04 checkpoint 17 already contains the needed polynomial, but its stated physical fibre sums the closing first endpoint \(X_3\) over the whole root set and therefore records only \(4n\).

Retaining the physical boundary root removes that entire factor.

Let
\[
c_i=(X_i,Y_i),\qquad
J_i=X_i-Y_i,\qquad
W_i=P(X_i)-P(Y_i),
\]
and on the clean chart define
\[
\Phi_{ij}
=
\frac{(W_i-W_j)(X_i-X_j)}{J_i-J_j}.
\]
The triangle holonomy is
\[
\mathcal H(c_1,c_2,c_3)
=
\Phi_{12}+\Phi_{23}+\Phi_{31}.
\]

Then:

\[
\boxed{
(c_1,c_2),\ X_3=z,\ \mathcal H=H_0
\Longrightarrow
\#\{c_3\}\le4
}
\tag{1}
\]

uniformly in the clean prefix, boundary root \(z\), and target holonomy \(H_0\), including \(H_0\ne0\).

Consequently, for an \(N\)-chord physical carrier \(\mathcal C\),

\[
\boxed{
\#\{(c_1,c_2,c_3)\in\mathcal C^3:
X_3=z,\ \mathcal H=H_0\}
\le4N^2.
}
\tag{2}
\]

This is exactly the aggregate fixed-boundary/fixed-holonomy theorem requested by C03 for branch B.

More importantly, it has a no-loss weighted/Bessel formulation: for arbitrary Hilbert-valued coefficients attached to closing chords, the analysis map
\[
c_3\mapsto (X_3,\mathcal H)
\]
has squared norm at most \(4\) **for each retained two-chord prefix**.  Thus the new monodromy coordinate can be inserted before prefix collapse without an \(n\)-scale replication cost.

---

## 1. Reuse the exact quartic from checkpoint 17

Checkpoint 16 gives
\[
\mathcal H
=
\frac{
\Delta_{XJ}\Delta_{JW}
}{
(J_1-J_2)(J_2-J_3)(J_3-J_1)
},
\tag{3}
\]
where
\[
\Delta_{XJ}
=
\det
\begin{pmatrix}
X_1&J_1&1\\
X_2&J_2&1\\
X_3&J_3&1
\end{pmatrix},
\]
\[
\Delta_{JW}
=
\det
\begin{pmatrix}
J_1&W_1&1\\
J_2&W_2&1\\
J_3&W_3&1
\end{pmatrix}.
\]

Fix a clean ordered prefix
\[
(c_1,c_2),
\]
a boundary root
\[
X_3=z,
\]
and a target holonomy
\[
H_0.
\]

Then
\[
Y_3=z-J_3
\]
and
\[
W_3=P(z)-P(z-J_3).
\tag{4}
\]

For a cubic \(P\) with leading coefficient \(a_3\ne0\),
\[
W_3=a_3J_3^3+O(J_3^2).
\tag{5}
\]

After clearing the denominator in
\[
\mathcal H=H_0,
\]
the equation is
\[
\boxed{
\Delta_{XJ}\Delta_{JW}
-
H_0
(J_1-J_2)(J_2-J_3)(J_3-J_1)
=0.
}
\tag{6}
\]

For fixed \(z\),

- \(\Delta_{XJ}\) is affine-linear in \(J_3\), with leading coefficient
  \[
  X_2-X_1;
  \]
- \(\Delta_{JW}\) is cubic in \(J_3\), with leading coefficient
  \[
  a_3(J_2-J_1);
  \]
- the cleared denominator term has degree only \(2\).

Hence on the clean prefix branch
\[
X_1\ne X_2,\qquad J_1\ne J_2,
\]
the left side of (6) is a genuine quartic in \(J_3\) with nonzero leading coefficient
\[
\boxed{
a_3(X_2-X_1)(J_2-J_1).
}
\tag{7}
\]

Therefore at most four \(J_3\)'s occur.

Since
\[
Y_3=z-J_3
\]
is then unique, (1) follows.

Endpoint-disjointness, exact switched-level restrictions, A02/B03 codes, original row colours, and the requirement \(H_0\ne0\) only delete candidates.

---

## 2. Global fixed-boundary/fixed-holonomy count

Let
\[
|\mathcal C|=N.
\]

Choose the ordered prefix
\[
(c_1,c_2)\in\mathcal C^2.
\]

There are at most \(N^2\) choices.

For each prefix, (1) leaves at most four physical \(c_3\)'s with the prescribed pair
\[
(X_3,\mathcal H)=(z,H_0).
\]

Therefore
\[
\boxed{
N_{z,H_0}^{(3)}
\le4N^2.
}
\tag{8}
\]

No \(n\)-factor remains.

Compare checkpoint 17:
\[
N_{H_0}^{(3)}\le4N^2n.
\]
The entire factor \(n\) there came from forgetting the closing physical boundary root.

---

## 3. Prefix-retained weighted Bessel theorem

The useful operator statement is stronger than (8).

Fix one clean prefix
\[
\pi=(c_1,c_2).
\]

Let
\[
\mathcal D_\pi
\]
be any physical set of eligible closing chords, and attach arbitrary vectors
\[
v_{\pi,c}\in\mathcal K
\]
in an auxiliary Hilbert space.

For a pair
\[
(z,H)
\]
define
\[
B_\pi(z,H)
=
\sum_{\substack{c\in\mathcal D_\pi:\\
X(c)=z,\ \mathcal H(\pi,c)=H}}
v_{\pi,c}.
\tag{9}
\]

Every fibre in (9) has size at most \(4\).

Cauchy inside each fibre gives
\[
\|B_\pi(z,H)\|^2
\le
4
\sum_{\substack{c:\\X(c)=z\\ \mathcal H(\pi,c)=H}}
\|v_{\pi,c}\|^2.
\]

The fibres partition \(\mathcal D_\pi\). Hence
\[
\boxed{
\sum_{z,H}
\|B_\pi(z,H)\|^2
\le
4
\sum_{c\in\mathcal D_\pi}
\|v_{\pi,c}\|^2.
}
\tag{10}
\]

Now direct-sum the prefix coordinate:
\[
\boxed{
\sum_{\pi,z,H}
\|B_\pi(z,H)\|^2
\le
4
\sum_{\pi,c}
\|v_{\pi,c}\|^2.
}
\tag{11}
\]

Thus
\[
\boxed{
\pi,c
\longmapsto
(\pi,X(c),\mathcal H(\pi,c))
}
\]
is a bounded-multiplicity Hilbert analysis map of norm at most \(2\).

This is the correct way to retain the new monodromy colour: **before** prefix collapse.

---

## 4. Exact switched level can be added at zero power cost

Checkpoint 17 observes that fixing one closing switched exact level
\[
t_{31}=-(W_3-W_1)
\]
reduces the closing chord fibre to
\[
M^{o(1)}
\]
even without fixing \(X_3\).

With the boundary root already retained, adding \(t_{31}\) only refines (9). Therefore
\[
\boxed{
\sum_{\pi,z,H,t_{31}}
\|B_\pi(z,H,t_{31})\|^2
\le
4
\sum_{\pi,c}
\|v_{\pi,c}\|^2.
}
\tag{12}
\]

Likewise any exact A02/B03 code may remain in the target Hilbert coordinate without increasing the multiplicity.

So the natural branch-B colour is
\[
\boxed{
(X_3,\ \mathcal H,\ t_{31},\ \text{exact code})
}
\tag{13}
\]
and it is available with constant/subpower analysis norm.

---

## 5. Interaction with C03 branch split

C03 checkpoint 22 proves:

- equal-voltage/coboundary branch: the full A03 Mellin character average is legally retained to C01's sparse \(S_4\) trace;
- non-coboundary branch: use the multi-level voltage/monodromy instead.

Checkpoint 31 supplies the missing local-to-aggregate theorem on branch B:

\[
\boxed{
\text{fixed physical boundary root}
+
\text{fixed nonzero monodromy}
\Longrightarrow
O(1)\text{ closing fibre per prefix}.
}
\tag{14}
\]

Therefore the former \(O(n)\) closing loss is not intrinsic. It was caused only by discarding the boundary root too early.

The branch-B problem is now a **placement** question analogous to the row-placement problems already resolved elsewhere:

> can the physical lower-bound chain retain one closing boundary root as a genuine vertex/Hilbert coordinate until the monodromy transform is applied?

If yes, the monodromy colour itself introduces no power loss.

---

## 6. What checkpoint 31 does not claim

Equation (11) does **not** justify summing over \(H\) at physical zero frequency after first collapsing the prefix.

A star may still put one closing chord in each of many holonomy values and add coherently if the holonomy coordinate is forgotten.

Thus the order is essential:
\[
\boxed{
\text{retain prefix}
\to
\text{retain boundary}
\to
\text{insert holonomy coordinate}
\to
\text{Bessel/return-germ step}
\to
\text{only then collapse}.
}
\]

This is the exact branch-B analogue of the no-forward-replication rules already learned for rows, phase slices, and affine colours.

---

## 7. Successor

The algebraic aggregate fibre requested by C03 is now closed.

The next theorem is no longer a counting problem. It is an operator-placement problem:

1. identify the boundary root in the current A05/C03 hard-level theta as a genuine record-vertex coordinate;
2. keep the two-edge prefix as the center/path Hilbert state supplied by B03/C06;
3. insert the exact B04 return-germ/monodromy colour while (11) is still valid;
4. compare its nonzero-holonomy blocks with the equal-voltage Jacobi branch.

If this placement is legal, branch B acquires a constant-norm monodromy analysis map, leaving only the final signed return-germ norm.

No global STATUS.md or HANDOFF.md edit is made.
