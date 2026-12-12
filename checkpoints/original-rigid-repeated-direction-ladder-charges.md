# Repeated-direction exact progression charges on rigid second-digit classes

**Proved conditional charges on the true integer stock, not a supplier of progressions in an arbitrary sparse \(U\).** Use the [rigid second-digit checkpoint](https://github.com/Su-long-ai/math/blob/2d7021ef2e4205bd205581a903752518cabbd83f/checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md), with adequate fixed order \(\ell\) (\(\ell\ge21\) for the final exceptional-row argument). Fix the same good residue \(r\bmod p\), a single auxiliary color, and its actual raw roots \(x=r+pt\) with \(u=t\bmod p\). Write \(f(X)=A X^3+B X^2+C X+E\), \(A\ne0\), \(B_z=3Az+B\). Work with \(p\nmid A B_r\). The only modular-to-true transfer used below is conservation of the two **integer** readings \(\sum t,\sum f(r+pt)\) when equal-length shores have equal first two \(u\)-moments modulo \(p\). The modulus, true roots and score alphabet remain the same.

## 1. Four-term progressions: bounded actual continuations from every start

Let \(u_0,u_0+h,u_0+2h,u_0+3h\in U\) with \(h\ne0\pmod p\). Their lifted \(t\)-values and exact score values have zero third forward difference by the modular first-two-moment test, including binomial multiplicities. The second difference of \(t\) is a multiple of \(p\), so the true \(t\)-sequence is \(t_j=t_0+vj+pc\binom j2\) with integer \(c,v\), \(v\equiv h\bmod p\). Set \(x_0=r+pt_0,\ V=4v+13pc\). Exact expansion, with no division by a modular zero, gives
\[
 \frac{\Delta^3f(x_j)}{p^3}=
       (v+pc)\left[6 B_{x_0}c+3A(2v^2+13vpc+8p^2c^2)\right].
\]
The first factor is nonzero by reduction at \(p\). Completing the square in the second yields
\[
       (105 A p^2c-8B_{x_0})^2-105(ApV)^2=64 B_{x_0}^2.                \tag{1}
\]
This is a true nonzero norm in the fixed real quadratic field \(\mathbb Q(\sqrt{105})\); \(B_{x_0}\) is a unit mod \(p\). All variables and the norm have polynomial height in \(n\). The count is \(n^{o(1)}\) uniformly in \(x_0,p\): the algebraic integer in (1) gives an ideal of norm \(64B_{x_0}^2\), with at most divisor-many possibilities in a fixed quadratic field; for each principal ideal, the units staying in the polynomial archimedean box give \(O(\log n)\) elements. The lower bound for either nonzero conjugate follows from the fixed nonzero norm and an upper bound on the other. Recover \(c,V,v\) from the two integer coordinates and then all four roots. Thus each actual start has \(n^{o(1)}\) such progressions, and the total at a fixed \(p\) across all good residues and colors is \(n^{1+o(1)}\).

## 2. Parallel three-term progressions: all nonexceptional rows cost divisor-many

For \(h\ne0\pmod p\), put \(U_h=\{u:u,u+h,u+2h\in U\}\). Any pair of starts in \(U_h\) gives the cube with directions \(h,h,u'-u\); repeated first two directions are allowed. At any repeated vertex use the same actual lift, available by injectivity in the good class. The three-cube gives the same true second raw difference \(D=x_0-2x_1+x_2=p^2 c\) and the same true second **score** difference \(F=f(x_0)-2f(x_1)+f(x_2)\) in both rows. For the raw difference this is the cube identity for \(t\) multiplied by \(p\); the modular first differences imply the extra factor \(p\) in \(D\). Thus \(D,F\) are common to all the rows of \(U_h\).

In such a row let \(z=x_1,\ W=x_2-x_0,\ Y=6Az+3AD+2B\), and put
\[
                         C_0(D)=4D(3AC-B^2)+3A^2D^3 .
\]
Then precisely
\[
 12AF-C_0(D)=Y[3A(W^2-D^2)+D Y]
             =Y[3A W^2+2B_z D].                                       \tag{2}
\]
To check it, use the true endpoint center \(X=z+D/2\).
The sum of their scores equals \(2f(X)+(W^2/2)B_X\). Subtract \(2f(X-D/2)\), Taylor expand, and use \(3A f'(X)=B_X^2+3AC-B^2\), \(Y=2B_X\). The \(3AD^2 Y\) terms then cancel in the last equality.

If the left-hand side of (2) is nonzero, \(Y\) divides a fixed nonzero polynomial-height integer and determines \(z\). For each \(z\), the equation determines \(W^2\) and hence the ordered endpoints up to two choices. This proves \(|U_h|\le n^{o(1)}\) unless the single common integer \(12AF-C_0(D)\) vanishes. It is a bound on the full same-color \(U_h\), not just those rows adjacent to a distinguished base.

## 3. The exceptional zero forces six true moments at smaller raw range

Take \(H=1+M/p^2\) and now let \(\beta>12/13\) in the near-six hypotheses of the rigid checkpoint, so \(H^6=o(p)\) by a fixed power. In the zero case \(Y\) is a unit mod \(p\); (2) says \(3A W^2+2B_z D=0\). Since \(W/p\equiv2h\ne0\pmod p\), \(c=D/p^2\ne0\). Also \(|c|\ll H=o(p)\) and so \(p\nmid c\).

Take the canonical integer representative of \(h\) and write \(W=p(2h+pw)\), \(|w|\ll H\). Writing \(z=r+pt\) for the actual middle root, the zero case gives
\[
   t=t_*+\alpha w+p\eta w^2,\qquad
    \alpha=-\frac{2h}{c},\quad \eta=-\frac1{2c},\quad
    t_*=-\frac{12Ah^2+2c B_r}{6Acp}\in\mathbb Z_{(p)}.                 \tag{3}
\]
The \(p\)-integrality of the constant follows by reducing the zero case mod \(p\) after dividing by \(p^2\), or by substituting any actual row. In particular \(B_r\equiv -6Ah^2/c\pmod p\). The parameter \(w\) determines the whole actual row, since \(W,z,D\) do. Denote by \(\mathcal W\) its actual parameter set, \(|\mathcal W|=|U_h|\).

For two genuine 21-term parameter tuples with equal first and second \(w\)-moments, (3) supplies \(\Delta t\equiv\Delta t^2\equiv0\pmod p\) for the true middle roots. Their actual score sums therefore agree. Write these scores as
\(f(x_*+\alpha v+\eta v^2)\) with \(v=pw,\ x_*=r+pt_*\). Its coefficients of degrees three through six are all \(p\)-units: since \(B_{x_*}\equiv B_r\), the cubic coefficient is
\[
 A\alpha^3+2B_{x_*}\alpha\eta\equiv -20Ah^3/c^3 ,
\]
the fourth is \(3A\alpha^2\eta+B_{x_*}\eta^2\equiv-15Ah^2/(2c^3)\), and the fifth and sixth are \(3A\alpha\eta^2,A\eta^3\). Use the exact score equality, dividing by \(p^3\) and reducing modulo \(p\); the true third \(w\)-power difference is a multiple of \(p\), hence zero by \(|w|^6\ll H^6=o(p)\). Repeat for degrees four through six. All six \(w\)-power sums agree **in the integers**.

By the weighted Vinogradov mean-value theorem in degree six, at \(s=21\), the number of collisions on the full six-moment tuple is \(\ll_\epsilon H^\epsilon |\mathcal W|^{21}\) (translate the \(O(H)\)-interval; the equations are translation invariant). Cite [Bourgain–Demeter–Guth, Theorem 4.1](https://arxiv.org/pdf/1512.01565) with indicator weights and periodic averaging. Cauchy gives at least \(H^{-o(1)}|\mathcal W|^{21}\) different full moment tuples. The argument just proved they inject into the first two moment readings on this same 21-fold stock, of which there are \(O(H^3)\). Thus \(|U_h|=|\mathcal W|\le H^{1/7+o(1)}=m^{2/7+o(1)}\), including the generic case in §2. No assertion that a sparse \(U\) has many 3-term progressions is used.

[Finite checks](../experiments/astra63_rigid_polynomial_cube.py) verify the exact third-difference factorization and norm, endpoint-center formula, exceptional zero parameterization and its unit decoder. The theorem is the algebraic counting argument, not a finite sparse experiment.
