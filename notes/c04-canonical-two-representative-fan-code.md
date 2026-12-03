# C04 checkpoint 04 — canonical two-representative B03 code for every p-unit fan transition

**Status.** PROVED exact canonical assignment and constant-fibre physical code. This directly answers the current integrator request for a canonical B03 direction/full-label assignment. It does **not** by itself prove the fan-load upper; it converts any superlinear fan reuse into exact phase/lift spread with no arbitrary lattice-basis choice.

Parent: Issue #25.  
Branch: \`research/c04-codegree-transfer\`.

## 1. Setup

Take one genuine four-root transition
\[
r=(x,y,z,w)
\]
on the cleaned first-prime branch. Write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
and
\[
t=jq-j'q'.
\]
Assume
\[
p\mid t,\qquad p\nmid j'.
\tag{1}
\]
The standard p-unit cleanup also gives the symmetric nonzero-gap conditions needed elsewhere; only \(p\nmid j'\) is used below.

Let
\[
a=a(r)\in\{1,\ldots,p-1\}
\]
be the unique least positive representative satisfying
\[
j\equiv a\,j'\pmod p.
\tag{2}
\]
Because \(p\mid t\), equation (2) implies
\[
q'\equiv a\,q\pmod p.
\tag{3}
\]

## 2. Two canonical primitive directions

Instead of choosing a shortest vector, reduced basis, or arbitrary representative in the slope lattice, take the two deterministic primitive directions
\[
v_0=(1,a),\qquad
v_1=(1,a-p).
\tag{4}
\]
They are both primitive, polynomial-height, and lie in the same mod-\(p\) slope lattice. They are nonparallel over \(\mathbb Z\), with
\[
\det(v_0,v_1)=-p.
\tag{5}
\]

Define their exact B03 lifts
\[
U_0=\frac{j-a j'}p,\qquad
V_0=\frac{q'-a q}p,
\tag{6}
\]
and
\[
U_1=\frac{j-(a-p)j'}p,\qquad
V_1=\frac{q'-(a-p)q}p.
\tag{7}
\]
Equations (2)--(3) make all four quantities integral.

The two full labels are therefore
\[
\lambda_0=(1,a,U_0,V_0),\qquad
\lambda_1=(1,a-p,U_1,V_1).
\tag{8}
\]

This assignment is canonical once the physical orientation is fixed. No geometry-of-numbers tie break and no direction menu are involved.

## 3. The lift differences recover the true chord invariants

Subtracting (6) from (7) gives the exact identities
\[
\boxed{j'=U_1-U_0,}
\tag{9}
\]
\[
\boxed{q=V_1-V_0.}
\tag{10}
\]
Then
\[
\boxed{j=a(U_1-U_0)+pU_0,}
\tag{11}
\]
and
\[
\boxed{q'=a(V_1-V_0)+pV_0.}
\tag{12}
\]

Thus the canonical code
\[
\boxed{
\mathfrak L_p(r)
=(a,U_0,V_0,U_1,V_1)
}
\tag{13}
\]
determines the exact integer quadruple
\[
(j,j',q,q').
\tag{14}
\]

In particular it also determines the exact carry
\[
t=jq-j'q'.
\tag{15}
\]
So no extra fixed-\(t\) hypothesis is required for the fibre theorem below.

This is the determinant-\(p\) specialization of C04 checkpoint 02's two-full-label rigidity, but here the two labels are **canonically attached to every p-unit transition**.

## 4. Absolute physical fibre at most four

For
\[
P(X)=A X^3+B X^2+C X+D,\qquad A\ne0,
\]
a fixed first-chord pair \((j,q)\) satisfies, with \(S=x+y\),
\[
q=
\frac A4(3S^2+j^2)+BS+C.
\tag{16}
\]
Hence
\[
3A S^2+4B S+(A j^2+4C-4q)=0.
\tag{17}
\]
There are at most two values of \(S\), and each determines the ordered chord \((x,y)\).

Likewise fixed \((j',q')\) has at most two ordered realizations \((z,w)\).

Therefore
\[
\boxed{
\#\{r:\mathfrak L_p(r)=\ell\}\le4.
}
\tag{18}
\]

This bound is:
- across all physical anchors;
- independent of the ambient root set \(A\);
- independent of the exact carry, which is already determined by the code;
- independent of any unproved anchor-free single-label theorem.

So checkpoint 04 does **not** use the C04 checkpoint-01 specialization that main placed on audit hold.

## 5. Exact-line projection and B01 phase-or-lift spread

The first half of the canonical code is the exact line label
\[
(1,a,U_0).
\tag{19}
\]
B01's proved fixed-line theorem applies because its direction has polynomial height and \(p\nmid a\):
\[
\#\{r:(1,a,U_0)\text{ fixed},\ t\text{ fixed}\}
\ll M^{o(1)}n.
\tag{20}
\]

Consequently, for any fixed-\(p,t\) physical family \(\mathcal R\) of size
\[
|\mathcal R|\ge n^{1+\sigma-o(1)},
\]
the canonical labels satisfy
\[
\#\{(a,U_0):r\in\mathcal R\}
\ge n^{\sigma-o(1)}.
\tag{21}
\]

Let \(D\) be the number of distinct residues \(a\), and let \(U_\#\) be the number of distinct first lifts \(U_0\). Then
\[
DU_\#\ge n^{\sigma-o(1)}.
\tag{22}
\]

The cofactor/Jacobi phase
\[
\lambda=a-a^{-1}\pmod p
\tag{23}
\]
has fibres of size at most two in \(a\). Therefore, if \(D_{\rm phase}\) is the number of distinct phases,
\[
D_{\rm phase}\ge D/2,
\]
and
\[
\boxed{
\max(D_{\rm phase},U_\#)
\ge n^{\sigma/2-o(1)}.
}
\tag{24}
\]

This recovers B01's phase-or-lift dichotomy on a **fully canonical assignment**. A power-large direction menu is no longer an ambiguity in the proof: it is simply the phase-rich branch of (24).

## 6. Direct fan-load interpretation

C01's current positive blocker is a fan load of schematic form
\[
L(p,V,\xi)
=
\#\{\widehat{\mathbf U}:
(\widehat{\mathbf U},V)\text{ realizes }\xi\}.
\tag{25}
\]

For every actual alternate A01 edge
\[
(\widehat U_0,V)
\]
that is a cleaned p-unit four-root transition, attach the code
\[
\mathfrak L_p(\widehat U_0,V).
\tag{26}
\]
For fixed \(V\), one value of this code permits at most four physical choices of \(\widehat U_0\), by (18).

Hence any remaining multiplicity in (25) after \(\widehat U_0\) has been canonically coded must come from:
1. the completion of the second alternate outer pair \(\widehat U_1\);
2. whatever coordinates are genuinely omitted from the residual label \(\xi\);
3. or coherent aggregation across many **different** canonical codes.

If \(\xi\) fixes the outer anti-diagonal score
\[
C=T(\widehat U_0)+T(\widehat U_1),
\]
then the positive cubic pair-score fibre supplies only \(M^{o(1)}\) completions of \(\widehat U_1\) for a fixed \(\widehat U_0\). In that common situation,
\[
\boxed{
L(p,V,\xi)
\ll M^{o(1)}
\cdot
\#\{\mathfrak L_p(\widehat U_0,V)\text{ attained}\}.
}
\tag{27}
\]
Equation (27) is stated only when the listed residual coordinates really fix \(C\); it is **not** assumed for a coarser \(\xi\).

Thus the fan-load problem is now cleanly split:
- bounded canonical-code support gives a direct load bound;
- superlinear load forces many canonical codes;
- at fixed \(t\), many canonical codes project via (21)--(24) to phase-rich or first-lift-rich structure.

## 7. Why the linear controls survive

The construction does not falsely eliminate the known matching families.

- A08.17 can keep one \((a,U_0)\) exact line at linear scale; (20) allows \(n^{1+o(1)}\) records there.
- A08.20 can keep the lift pair fixed while the slopes \(a\) vary through \(\asymp n\) high-height values; this is the phase-rich side of (24).
- Neither is superlinear, so neither contradicts the fan-load target.

## 8. Impact and exact successor

**CLAIM.** Every cleaned p-unit transition has a deterministic two-full-label B03 code \(\mathfrak L_p\) with absolute physical fibre at most four.

**IMPACT.** The current integrator request for a canonical direction/full-label assignment is resolved at the physical-transition level. There is no need to choose among many primitive directions or to pay a direction-menu multiplicity.

**STILL OPEN.** A positive fan can still be large by ranging over many distinct canonical codes. Constant fibre alone does not give cancellation across those values.

**NEXT.** On a dyadic fan-load slice with fixed \(p,t,V,\xi\):
1. retain the canonical first-line variables \((a,U_0)\);
2. split by (24);
3. on the phase-rich branch, feed the distinct \(\lambda=a-a^{-1}\) values to A01's cofactor-chirp / exact-level partial-permutation operator;
4. on the lift-rich branch, keep the integer \(U_0\) Fourier variable instead of collapsing it at zero frequency;
5. if \(\xi\) does not fix the outer score \(C\), first isolate the exact \(C\)-multiplicity rather than summing it positively.

Regression: \`experiments/c04_canonical_two_representative_code.py\`.
