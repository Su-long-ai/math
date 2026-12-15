# A determinantal product tag on the genuine signed multiplier Gram

2026-12-15 UTC. **Exact real reference and complete
arithmetic; the sparse transfer remains open.**

Use the [actual well-separated multiplier pairs](polylog-friable-energy-distinct-dilates.md#4-signed-cleanup-of-close-outer-slope-pairs).
Write positive outer labels \(u_i\asymp D\), signed
short cofactors \(v_i\asymp\pm T/D\), and
\[
 H=\sum_i u_i v_i,\quad \Delta=u_1u_4-u_2u_3,\quad
 R=\Delta v_1v_2v_3v_4,\quad J=HR .
\]
Order slots so their pair coefficients are
\((u_1,u_2),(u_3,u_4)\), with appropriate signs in
\(v_i\). The outer separation makes \(\Delta\ne0\).
These are literal integer tags on the original words.

## 1. The exact real tag and its variance

Any positive true-angle test whose Fourier support is
strictly below the smallest possible nonzero \(|J|\)
reads exactly the separated equality mass against
any bounded unchanged decoration equal to 1 at \(H=0\).
If \(|\Delta|\ge D^\kappa\) and the short stock is kept
at size \(V\,T^{-o(1)}\) or higher, that threshold is
\(D^\kappa V^4 T^{-o(1)}\). The usual envelope and
Hölder delete smaller original roots at subpower scale.

At fixed nonzero integer \(J\), the values of
\(H,\Delta,P_v=\prod_i v_i\) have only \(T^{o(1)}\)
signed divisor allocations. For fixed \(P_v\) the whole
short word has only \(T^{o(1)}\) factor allocations.
Fix this word and \(H,\Delta\). Given \(u_1,u_2\),
the equations for \(u_3,u_4\) are linear, with
determinant \(u_1v_3+u_2v_4\). In the nonzero case
there is at most one result; in the zero case choosing
\(u_1\) fixes \(u_2\), and \(u_3\) fixes \(u_4\).
Thus the whole tag fibre costs at most
\(|U|^2T^{o(1)}\). With \(T^{4/3+o(1)}\) total actual
factor words, the off-zero real-angle variance is
at most \(T^{4/3+2\gamma/3+o(1)}\),
well below \(T^{2\beta}\) in the relevant range.
For polynomial-size ordinary prime banks, discarding
words nonunit at \(p\) (either a slot or \(\Delta\))
costs negligible average equality mass by the genuine
divisor count. Nothing here supplies an independently
low upper on the narrow exact window.

## 2. True joint completion is identically zero

At \(q=p^j,\ p\ge7,\ j\ge2\), restrict all eight
slots and \(\Delta\) to units. Take \(k,\ell\) units
and write \(A=t+k/R+\ell R\), \(B=-k/R+\ell R\).
Assume \(t^2-4k\ell\) is nonsquare modulo \(p\).
The complete signed kernel on all eight coordinates
\[
        q^{-8}\sum e_q(H A)
\]
is exactly zero. Indeed \(A\ne0\) on the unit torus.
In outer and short variables respectively, \(H\)
is homogeneous of degree 1, whereas \(R\) has degrees
2 and 4. At a stationary residue the two Euler
equations would give
\[
          H(A+2B)=H(A+4B)=0 .
\]
If \(H\ne0\), this gives \(B=0=A\), impossible.
If \(H=0\), the gradient is \(A\nabla H\), also
impossible because the slots are units. Absence of
a stationary residue modulo \(p\) gives exact zero
at every depth \(j\ge2\) by the top digit sum.

With \(p\equiv1\bmod4\) and \(k\ell\) nonsquare,
\(B\) itself never vanishes. Insert arbitrary modular
physical-root twists \(L=\sum_i t_i u_i v_i\).
Then the Euler equations add the **same** \(L\),
so a stationary residue still has \(H=0\), and its
gradient forces \(t_i=-A\) for every slot.
Thus the complete kernel is zero in every genuinely
noncommon physical-root twist modulo \(p\).
In a common twist use the previous discriminant
at its actual common value.

At depth two, allow arbitrary multiplicative characters
on \(u_i,v_i\), with slopes \(\lambda_i^u,\lambda_i^v\)
on the last digit. If the two groups have equal
slope sums, the subtracted Euler equations again
give \(H=0\) when \(B\ne0\), and the log-coordinate
gradient requires \(\lambda_i^u=\lambda_i^v\)
slot by slot. These are exact support restrictions on
completed coefficients, not separate residue
flatness claims about the true factors.

## 3. Uniform outer-only stationary bound

Hold the four signed \(v_i=\alpha_i\) fixed and
absorb \(P_v\) into \(k,\ell\) (their product is
unchanged). Write \(P=\Delta\) and let \(M\) be
the symmetric involution
\(M(u_1,u_2,u_3,u_4)=(u_4,-u_3,-u_2,u_1)\), so
\(P=u^\mathsf T M u/2\).
The stationary equation for \(H A(P)\) is
\(A\alpha+H A'Mu=0\).
As above \(H\ne0\), so \(A'\ne0\) and
\(u=c M\alpha\).
Then \(P=c^2(\alpha_1\alpha_4-\alpha_2\alpha_3)\),
\(H=2c(\alpha_1\alpha_4-\alpha_2\alpha_3)\) and
\[
               3\ell P^2+tP-k=0.
\]
There are at most four stationary points; if that
short determinant vanishes mod \(p\) there are none.
At a critical point the Hessian is
\[
    H A'M+(2cA'+Hc^2 A'')\alpha\alpha^\mathsf T.
\]
The determinant lemma after factoring \(H A'M\)
gives the factor \(3+2P A''/A'\).
Degeneracy would force \(3\ell P^2+k=0\) and hence
\(t^2+12k\ell=0\). With this second discriminant
excluded, stationary phase gives the normalized
\(O(q^{-2})\) outer bound at every depth \(j\ge2\).
For example \(p=7,t=0,k=\ell=1\) has no critical
point because \(1/3\) and \(-1\) are both nonsquares.

## 4. Exact gauge identity and the real limit

The modular transformation
\(u_i\mapsto s u_i,\ v_i\mapsto s^{-1}v_i\) leaves
the actual root residue \(u_i v_i\) unchanged
and sends \(R\mapsto s^{-2}R\).
Averaging \(s=1+pz\) at depth two, where \(B\ne0\),
kills exactly the unit-\(H\) words and leaves the
original carrier on \(p\mid H\). This average can
multiply the same fixed original real word tag
\(e(\delta J)\). It still contains all the true
equality mass and needs a genuine independent
bound on its sparse matched factor stock.

Nor is the full factorization orbit a physical
uniform distribution. For true roots, there are
only divisor-many literal split choices; modular
gauge averaging is an algebraic identity, not
permission to complete these choices independently.
For a completely uniform outer gauge at fixed
root residues, \(R=P_x\big((u_2u_3)^{-1}-
(u_1u_4)^{-1}\big)\) is uniform on the units
by scaling a row of reciprocal outer coordinates.
This yields just the ordinary Kloosterman projection
in \(H\), with its exact common stationary floor.
The remaining falsifiable test is a low true-word
upper in the same separated Gram and real \(J\)
window, without replacing the factor stocks by
uniform gauge or discarding their matched modes.
