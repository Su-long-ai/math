# Rooted face labels are translated CDW six-root defects

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact same-carrier coupling between the current rooted
\((H,K)\) face-label convolution and the new Cushman--Demeter--Wu six-root
defect. This removes the main provenance gap in the external-theorem
adaptation: every genuine high-compatible rooted-book face already carries
the CDW coordinate.

Continue with the literal twelve-root hollow notation used in

\`c4-l2-rooted-face-label-convolution.md\`.

Root the hollow \(C_4\) at the actual ordered edge \(01\).  Write

\[
e=(x_{01},y_{01}),
\qquad
h=P(y_{01})-P(x_{01})\ne0,
\tag{1}
\]

and define the anchor raw moments

\[
J_e=y_{01}-x_{01},
\qquad
Q_e=y_{01}^2-x_{01}^2.
\tag{2}
\]

For \(k\in\{2,3\}\), the existing rooted face label is

\[
\Lambda_k=(H_k,K_k)
=
(J_{0k}-J_{1k},\,
 Q_{0k}-Q_{1k}).
\tag{3}
\]

The claim is that the same physical face gives a six-root
Cushman--Demeter--Wu defect

\[
\boxed{
\Delta_k
=
(H_k-J_e,\ K_k-Q_e).
}
\tag{4}
\]

Moreover the current Hamiltonian joint curl is exactly

\[
\boxed{
(C^J_0,C^Q_0)
=
\Delta_2-\Delta_3.
}
\tag{5}
\]

Thus the rooted face-label plane and the new six-root defect plane differ
only by an anchor-dependent translation, and that translation disappears
in the curl.

---

## 1. One rooted face is literally an \(R_h\) witness

Orient every physical edge \(ij\) increasingly and write

\[
J_{ij}=y_{ij}-x_{ij},
\qquad
Q_{ij}=y_{ij}^2-x_{ij}^2,
\tag{6}
\]

with

\[
P(y_{ij})-P(x_{ij})=v_j-v_i.
\]

Fix \(k\in\{2,3\}\).

The two non-anchor face edges have scores

\[
q_k:=v_k-v_0
=
P(y_{0k})-P(x_{0k}),
\tag{7}
\]

and

\[
q_k-h
=
v_k-v_1
=
P(y_{1k})-P(x_{1k}).
\tag{8}
\]

Therefore

\[
q_k-(q_k-h)=h.
\]

So the four actual roots on edges \(0k\) and \(1k\) are one genuine
four-root witness counted by the positive scalar level \(R_h\).

On the high-compatible rooted-book core, both

\[
q_k,\ q_k-h
\]

are themselves self-high chord values, but this extra fact is not needed
for the identity below.

The hollow face guarantees that the four witness roots are distinct from
one another and from the two anchor roots.  Hence the resulting six-root
collision is already on the private branch required by the CDW checkpoint.

---

## 2. Exact six-root ordinary defect

Use the role convention of
\`main-self-high-cdw-six-root-linear-defect.md\`:

\[
a=y_{01},\qquad b=x_{01},
\]
\[
x=y_{0k},\qquad y=x_{0k},
\]
\[
u=y_{1k},\qquad v=x_{1k}.
\tag{9}
\]

Then

\[
P(a)-P(b)=h,
\]
\[
P(x)-P(y)=q_k,
\]
\[
P(u)-P(v)=q_k-h.
\]

The CDW ordinary defect is

\[
\begin{aligned}
H^{\rm CDW}_k
&=
x+v+b-y-u-a\\
&=
y_{0k}+x_{1k}+x_{01}
-x_{0k}-y_{1k}-y_{01}\\
&=
(y_{0k}-x_{0k})
-(y_{1k}-x_{1k})
-(y_{01}-x_{01}).
\end{aligned}
\]

Therefore

\[
\boxed{
H^{\rm CDW}_k
=
J_{0k}-J_{1k}-J_e
=
H_k-J_e.
}
\tag{10}
\]

This is an exact characteristic-zero identity.

---

## 3. Exact six-root quadratic defect

The same calculation in degree two gives

\[
\begin{aligned}
K^{\rm CDW}_k
&=
y_{0k}^2+x_{1k}^2+x_{01}^2
-x_{0k}^2-y_{1k}^2-y_{01}^2\\
&=
Q_{0k}-Q_{1k}-Q_e.
\end{aligned}
\]

Hence

\[
\boxed{
K^{\rm CDW}_k
=
K_k-Q_e.
}
\tag{11}
\]

Thus (4) follows.

The degree-three signed defect is zero, because

\[
q_k-(q_k-h)-h=0.
\]

So every rooted hollow face is literally a private six-root
degree-\((1,2,3)\) moment collision with defect

\[
(H_k-J_e,\ K_k-Q_e,\ 0).
\tag{12}
\]

---

## 4. Hamiltonian joint curl is a difference of two CDW defects

The current rooted face-label theorem gives

\[
(C^J_0,C^Q_0)
=
\Lambda_2-\Lambda_3.
\tag{13}
\]

Using

\[
\Lambda_k
=
\Delta_k+(J_e,Q_e),
\]

the common anchor shift cancels:

\[
\boxed{
(C^J_0,C^Q_0)
=
\Delta_2-\Delta_3.
}
\tag{14}
\]

This is the exact bridge sought between

- self-high scalar witnesses;
- rooted face labels;
- the broad Hamiltonian joint-curl residual.

No new coordinate or atlas copy is introduced.

The other two Hamiltonian cycles have the identical statement after
permuting the rooted edge.

---

## 5. Shifted rooted face measure

Let

\[
\mu_e(H,K)
\]

be the existing rooted face-label measure for the actual anchor edge \(e\).

Define its anchor-shifted version

\[
\boxed{
\eta_e(\delta,\kappa)
=
\mu_e(J_e+\delta,\ Q_e+\kappa).
}
\tag{15}
\]

Then \(\eta_e\) counts literal private CDW six-root defects on the rooted
faces of \(e\).

All previous face-label facts are translation invariant:

\[
\|\eta_e\|_\infty
=
\|\mu_e\|_\infty
\le
M^{o(1)},
\tag{16}
\]

\[
\|\eta_e\|_1
=
\|\mu_e\|_1
\le
R_h,
\qquad
h=P(y_{01})-P(x_{01}),
\tag{17}
\]

and the rooted joint-curl convolution is unchanged:

\[
\boxed{
(\eta_e*\widetilde{\eta_e})(c)
=
(\mu_e*\widetilde{\mu_e})(c).
}
\tag{18}
\]

So every existing convolution/curl theorem may be restated in the CDW
coordinates without changing its count.

---

## 6. New global vertical-slice theorem

For one fixed ordinary CDW defect \(\delta\), sum over all actual ordered
anchor edges and all quadratic defects:

\[
\sum_e\sum_{\kappa}\eta_e(\delta,\kappa).
\tag{19}
\]

Every term is one ordered private sextuple satisfying

\[
x_1+x_2+x_3-x_4-x_5-x_6=\delta,
\]

and

\[
P(x_1)+P(x_2)+P(x_3)
=
P(x_4)+P(x_5)+P(x_6),
\]

with the roles fixed by (9).

Therefore the Cushman--Demeter--Wu shifted collision theorem applies
directly:

\[
\boxed{
\sum_e\sum_{\kappa}
\eta_e(\delta,\kappa)
\ll_\varepsilon
n^{3+\varepsilon}.
}
\tag{20}
\]

This is a new global anisotropic bound on the rooted face-label measures.

In the original \(\mu_e\) coordinates it reads

\[
\boxed{
\sum_e
\sum_K
\mu_e(J_e+\delta,K)
\ll_\varepsilon
n^{3+\varepsilon}.
}
\tag{21}
\]

The vertical line in each face-label plane moves with the actual anchor
moment \(J_e\).  That moving translation is exactly why (21) was not visible
from a fixed global \((H,K)\) menu.

The quadratic coordinate has been summed completely in (20)--(21) at no
extra root-power cost.

---

## 7. Menu consequence for rooted-book incidences

Let

\[
\mathcal D\subset\mathbb Z
\]

be a supplied menu of shifted ordinary face defects, with

\[
J=|\mathcal D|.
\]

Summing (20),

\[
\boxed{
\sum_e
\sum_{\delta\in\mathcal D}
\sum_\kappa
\eta_e(\delta,\kappa)
\ll_\varepsilon
J n^{3+\varepsilon}.
}
\tag{22}
\]

Equivalently, the total number of actual rooted hollow faces whose
anchor-shifted ordinary label lies in \(\mathcal D\) is at most
\(J n^{3+o(1)}\).

Suppose now a dyadic rooted-book block has

\[
B\le \|\eta_e\|_1<2B
\tag{23}
\]

on every active anchor, and a fraction at least \(\theta\) of the face mass
of each active anchor lies in \(\mathcal D\).

If \(E\) is the number of active anchors, then

\[
\theta B E
\ll
M^{o(1)}J n^3,
\]

so

\[
\boxed{
E
\ll
M^{o(1)}
{J n^3\over \theta B}.
}
\tag{24}
\]

This is a direct global count of broad high-compatible rooted books from
the CDW theorem.

---

## 8. Rooted C4 count on a book-size dyad

One rooted hollow \(C_4\) selects two face states from the same anchor
book.  The existing completion theorem gives only subpower physical
multiplicity once the two actual faces are fixed.

Hence on the dyad (23),

\[
N_{C_4}
\ll
M^{o(1)}
E B^2.
\tag{25}
\]

Insert (24):

\[
\boxed{
N_{C_4}
\ll
M^{o(1)}
{\;J\,B\,n^3\over\theta}.
}
\tag{26}
\]

Thus a shifted-ordinary-defect menu pays the book-size dyad whenever

\[
\boxed{
J B
\le
M^{-o(1)}
\theta\,{U^2\over n^2},
}
\tag{27}
\]

because the lawful short-\(C_4\) target is \(M^{o(1)}nU^2\).

At the top dyad \(U\asymp n^2\),

\[
\boxed{
J B
\le
M^{-o(1)}\theta n^2.
}
\tag{28}
\]

For the borderline broad-book size

\[
B\asymp U/\sqrt n\asymp n^{3/2},
\]

this pays every shifted-defect menu of size

\[
\boxed{
J\le n^{1/2-o(1)}.
}
\tag{29}
\]

This is weaker than the independent edge-load × CDW ledger when the same
anchor carries quadratically many hollow completions, but it has a decisive
advantage: the CDW labels here are the **actual two rooted face labels whose
difference is the Hamiltonian joint curl**.

So (26) is the correct interface for the broad-curl branch.

---

## 9. New exact normal form for the generic broad-curl residual

After the current self-high and rooted-book pruning, a bad generic short
family may now be required to have simultaneously:

1. broad high-compatible face books;
2. broad complete six-curl support at the \(U^2/n^2\) scale;
3. for every rooted Hamiltonian orientation, broad support in the
   anchor-shifted CDW ordinary coordinate
   \[
   \delta=H_{\rm face}-J_{\rm anchor};
   \]
4. the joint curl is exactly the difference of two full CDW defect vectors
   \[
   (\delta,\kappa).
   \]

Thus the remaining positive carrier can be phrased as a three-anchor
additive-energy problem on genuine private six-root convex-curve
collisions.

This is stronger than the former opaque statement “all three joint curls
are broad”.

A successful successor may now use the same external \(J_3\) theorem at
the **input face level** before the two faces are convolved, rather than
only applying VMVT after a curl value has already been fixed.

No such three-anchor convolution theorem is claimed here.

**Main scalar eighth remains OPEN.**
