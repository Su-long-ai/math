# B04 checkpoint 07 — fully A05-rainbow C4 with no identity component

**Status: exact finite witness and complete all-branch jet test.** This is a genuine integer-root, common-selector, fully A05-rainbow even cycle. Its actual selected return germ is nonidentity, and the stronger B04 test checks all 16 leading-branch choices: exactly one has multiplier product \(M=1\), but its next coefficient is \(H=10\ne0\). Hence no branch satisfies the necessary identity-component condition \((M,H,J)=(1,0,0)\). The four actual conic correspondences have exactly five ordered closed cycles over \(\mathbf F_{43}\), one of which is the physical integer cycle.

This is a short arithmetic-selected subfamily, not a claim about every long-cycle packing. It is compatible with the finite-jet voltage obstruction: sufficiently long cycles can be flat to any prescribed finite order.

## 1. Exact native cell

Take
\[
P(X)=X^3+X,\qquad p=43,\qquad t=-34228.
\]
The four native records are \((D,C,A,B)\):
\[
\begin{aligned}
&(12,32,6,15),\\
&(12,36,26,19),\\
&(28,36,31,34),\\
&(28,32,10,29).
\end{aligned}
\]
They form the graph cycle
\[
32\to12\to36\to28\to32.
\]

For each edge put
\[
s=A+D,\quad r=B+C,\quad
a=A^2-AD+D^2+1,\quad b=B^2-BC+C^2+1.
\]
The exact data are:

| Edge \((D,C,A,B)\) | \(s\) | \(r\) | \(a\) | \(b\) |
|---|---:|---:|---:|---:|
| \((12,32,6,15)\) | 18 | 47 | 109 | 770 |
| \((12,36,26,19)\) | 38 | 55 | 509 | 974 |
| \((28,36,31,34)\) | 59 | 70 | 10 | 1229 |
| \((28,32,10,29)\) | 38 | 61 | 325 | 938 |

Every row has
\[
(g_0,h_0)=(\gcd(s,r),\gcd(a,b))=(1,1),
\qquad T=\frac{t}{g_0h_0}=-34228.
\]
All four primitive entries are \(43\)-units, and every edge satisfies
\[
P(A)-P(B)-P(C)+P(D)=-34228.
\]
Writing \(P(x)=\rho_x+43L_x\), every edge has
\[
\rho_A+\rho_D-\rho_B-\rho_C=-43,
\qquad
L_A+L_D-L_B-L_C=-795.
\]
Thus
\[
(p,t,g_0,h_0,T,\eta)=(43,-34228,1,1,-34228,-1)
\]
and the common exact lifted shift is
\[
\boxed{(p\eta,K-\eta)=(-43,-795),\qquad K=t/p=-796.}
\]

The twelve physical roots are exactly
\[
\{6,10,12,15,19,26,28,29,31,32,34,36\}.
\]
The four graph vertices and eight companion roots are pairwise disjoint.

## 2. Full A05 rainbow and B04 rooted colors

The seven A05 integer labels, in the native edge order above, are:

| Label | Four exact values |
|---|---|
| \(h\) | \(-29,-17,-11,-23\) |
| \(A\) | \(180,-168,24,76\) |
| \(B\) | \(78,70,30,22\) |
| \(C\) | \(846,2090,4130,2318\) |
| \(R=AB\) | \(14040,-11760,720,1672\) |
| \(\Omega\) | \(-21017,-23657,-34643,-56323\) |
| \(N\) | \(-42689,-41121,-45443,-43299\) |

Every row is injective. In particular this is a **fully A05-rainbow** \(C_4\), unlike checkpoint 06 where the ordinary-defect color \(h\) repeated.

For B04, the four shape pairs are
\[
(\alpha,L)=(6,41),(20,20),(5,33),(6,11),
\]
and are distinct. The remaining rooted colors are
\[
g=(14,17,30,27),\qquad
\rho=(27,22,14,13),\qquad
\beta=(20,17,35,21),
\]
all injective, while the tangent-refined phase pairs are
\[
(\Omega/g,\ell)=
(13,6),(35,15),(22,37),(13,5),
\]
also injective. The individual \(\alpha\) and \(\Omega/g\) values each repeat once, so the paired-color formulation is essential; no stronger unpaired claim is made.

The switch-shape coefficients \((A_1,A_2)\) are
\[
(11,28),(38,13),(10,14),(38,12).
\]
For all four edges, the generic \((2,2)\) stratum parameters \(D=3\), \(\alpha-1\), \(A_2\), \(C=A_1^2-\frac43A_2(\alpha-1)\), and \(E=A_2-3A_1+3(\alpha-1)\) are nonzero modulo \(43\). The physical points \(W=3D,\ W'=3C\) lie on their actual switch conics, and both local projections are unramified.

## 3. Alternating signs and exact companion turns

The traversal records, with the turn convention \(D_i=P(d_i)-P(c_{i+1})\), are
\[
(32,12,6,15),\quad
(12,36,19,26),\quad
(36,28,31,34),\quad
(28,32,29,10).
\]
Their exact levels are
\[
(34228,-34228,34228,-34228)=(-t,t,-t,t).
\]
The transition sums are
\[
\Sigma=(30928,23952,-488,29352),
\]
and the actual companion turns are
\[
\boxed{D=(-3488,-12220,14920,788).}
\]
Directly,
\[
D_i=\frac{\Sigma_{i+1}-\Sigma_i}{2}
\]
cyclically, and
\[
\gcd(3488,12220,14920,788)=\boxed{m=4}.
\]
Every turn is nonzero modulo \(43\). Thus this is an actual common \(m\)-chord four-role cycle, not a carry-only construction.

## 4. Actual selected return germ

For each native edge use B04's actual quadratic switch conic
\[
A_2(W'-W)^2+3A_1W(W'-W)+3(\alpha-1)(W^2+3)=0
\pmod {43},
\]
with \(W=3D\), \(W'=3C\). Traverse the four edges as inverse/native/inverse/native, so reversal uses the inverse germ.

At the physical anchor \(32\), the centered coordinate is
\[
x=W-3\cdot32,\qquad 3\cdot32=10\pmod{43}.
\]
The four native local derivatives are \(6,15,37,5\), all nonzero. Composing the actual local branches gives
\[
\boxed{
F(x)=23x+5x^2+23x^3+x^4+4x^5+O(x^6)
\pmod{43}.
}
\]
In particular \(F'(0)=23\ne1\). The selected physical branch is already nonidentity at first order.

## 5. All 16 leading branches: no identity component

For each edge, the leading multiplier \(\mu\) solves
\[
Q_{\alpha,L}(\mu)
=A_2(\mu-1)^2+3A_1(\mu-1)+3(\alpha-1)=0.
\]
The two roots, in edge order, are
\[
\{10,20\},\quad\{4,19\},\quad\{16,33\},\quad\{21,36\}.
\]
For each selected branch, B04's Laurent coefficients are
\[
\nu=-\frac{3(\alpha-1)D}{Q'(\mu)},\qquad
\xi=-\frac{A_2\nu^2}{Q'(\mu)},\qquad D=3.
\]
For the first and third edges the traversal reverses the native correspondence. If
\[
W'=\mu W+\nu/W+\xi/W^3+\cdots,
\]
the inverse branch has coefficients
\[
\left(\mu^{-1},-\nu,-\nu^2\mu-\xi\mu^2\right).
\]
Using these inverse coefficients on edges 1 and 3, and the recurrence
\[
\begin{aligned}
M'&=\mu M,\\
H'&=\mu H+\nu/M,\\
J'&=\mu J-\nu H/M^2+\xi/M^3,
\end{aligned}
\qquad (M,H,J)_{\rm initial}=(1,0,0),
\]
gives the following complete table in \(\mathbf F_{43}\):

| \((\mu_1,\mu_2,\mu_3,\mu_4)\) | \(M\) | \(H\) | \(J\) |
|---|---:|---:|---:|
| (10,4,16,21) | 36 | 21 | 34 |
| (10,4,16,36) | 31 | 15 | 12 |
| (10,4,33,21) | 37 | 35 | 38 |
| (10,4,33,36) | 2 | 14 | 34 |
| (10,19,16,21) | 42 | 17 | 2 |
| (10,19,16,36) | 29 | 5 | 37 |
| (10,19,33,21) | 36 | 23 | 9 |
| (10,19,33,36) | 31 | 0 | 0 |
| (20,4,16,21) | 18 | 19 | 5 |
| (20,4,16,36) | 37 | 9 | 31 |
| (20,4,33,21) | 40 | 38 | 36 |
| **(20,4,33,36)** | **1** | **10** | **24** |
| (20,19,16,21) | 21 | 0 | 15 |
| (20,19,16,36) | 36 | 7 | 21 |
| (20,19,33,21) | 18 | 23 | 6 |
| (20,19,33,36) | 37 | 22 | 40 |

Exactly one branch has \(M=1\), and it has \(H=10\ne0\). Therefore **none of the 16 branches satisfies**
\[
(M,H,J)=(1,0,0).
\]
By B04 checkpoint 01's identity-component criterion, the full four-correspondence composite has no identity component. The multihomogeneous Bézout bound consequently gives at most
\[
\boxed{2^{4+1}=32}
\]
geometric closed root cycles for this fixed ordered shape tuple.

## 6. Exact finite-field fixed-cycle count

Independently homogenize each actual \((2,2)\) conic on
\(\mathbf P^1(\mathbf F_{43})\), use inverse relations on edges 1 and 3, and enumerate all ordered closed tuples. There are exactly five:
\[
\boxed{
(10,36,22,41),\
(13,13,13,13),\
(30,30,30,30),\
(33,7,21,2),\
(\infty,\infty,\infty,\infty).
}
\]
The physical integer-root cycle is
\[
(3\cdot32,3\cdot12,3\cdot36,3\cdot28)
=(10,36,22,41)\pmod{43},
\]
so it is one of the five. The finite-field count is a regression for this exact shape tuple; the no-identity conclusion comes from the all-branch Laurent test, not from the finite-field count alone.

## 7. Scope and next discriminating target

This is a single finite, fully A05-rainbow, common-selector \(C_4\). It supplies an exact local nonidentity criterion and a fixed-shape exception bound, but **does not** establish a positive proportion of nonflat cycles in a growing family, an aggregate \(1/N_g\)-weighted saving, or closure of the scalar eighth.

The finite-jet voltage obstruction remains in force for sufficiently long arbitrary cycle extractions. The next target is therefore not arbitrary long-cycle nonflatness. It is to:
1. derive the algebraic exceptional locus for a short \(C_4\) shape tuple where some branch has \(M=1,H=0\);
2. pull that locus back to the exact integer \((p,t,T,\eta)\) and rooted gap variables, using the supplied integer-resultant tracker only after checking its nonresonance hypotheses;
3. count such exceptional short cycles across a genuine maximal-band selector cell, while preserving the original row normalization and integer \(\Omega\).

No primary-owner file, global STATUS/HANDOFF, or upstream PR was changed.
