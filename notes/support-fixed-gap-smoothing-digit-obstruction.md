# Exact fixed-gap A05 selectors do not fix the canonical smoothing digit

A [common first smoothing digit and fixed Jacobi phase](support-common-sheet-smoothing-digit-cuts.md) are payable on true marked rows. This does not follow from A05's existing common primitive determinant and lifted-root shift. The following is a genuine all-eight-distinct, non-pure, depth-one counterexample to that pointwise implication, even with **both exact chord gaps fixed**. It is not a counterexample to the unrestricted estimate, nor a superlinear family or a packed pair of cycles.

Take \(P(X)=X^3+X\), \(p=71\), actual prescribed set
\[
 A=\{4,7,27,28,32,35,63,64\},\qquad n=8,\qquad M=64=n^2.
\]
Its eight raw residues and eight score residues are distinct. The score residues in the displayed sorted order are \(68,66,43,41,69,26,48,5\). Consider these two physical native rows in the original order \((x,y,z,w)\):
\[
                    (35,32,64,63),\qquad (7,4,28,27).
\]
Both have \(j=x-y=3,\ j'=z-w=1\) exactly. Their common nonzero exact scalar is
\[
   t=P(x)-P(y)-P(z)+P(w)=-1988=-71\cdot28,\qquad p\parallel t.
\]
The normalized quotient \(\lambda=j/j'=3\) is the same even over \(\mathbb Q\); the Jacobi phase \(\Omega/g=\lambda-\lambda^{-1}\) is \(50\bmod71\) in both, and is not zero. The two different score row colors are \(g=28,69\bmod71\).

For the literal primitive determinant data,
\[
 s=x+w,\quad r=y+z,\quad a=x^2-xw+w^2+1,\quad b=y^2-yz+z^2+1,
\]
the two true tuples \((s,r,a,b)\) are \((98,96,2990,3073)\) and \((34,32,590,689)\). All four entries are \(p\)-units in both. Thus \(g_0=\gcd(s,r)=2,h_0=\gcd(a,b)=1\) and the same exact primitive determinant is \(T=t/(g_0 h_0)=-994\). With \(V_p(\alpha)=(P(\alpha)\bmod p,\lfloor P(\alpha)/p\rfloor)\), both actual shifts
\[
              V_p(x)+V_p(w)-V_p(y)-V_p(z)
\]
are exactly \((0,-28)\), hence have the same \(\eta=0\). These are the definitions in the [A05 maximal-band normal form](https://github.com/Su-long-ai/math/blob/research/a05-deterministic-core/notes/a05-maximal-band-primitive-determinant-and-cycle-packing.md). The true cofactor determinants are different, \(32924\) and \(6716\).

Nevertheless the genuine carry deformation's first coefficient
\[
             C_*=12w^2+4(1-\lambda)
\]
takes two different unit residues \(50,7\bmod71\). The two residual marked conics are nondegenerate, with discriminants \(42,43\bmod71\) and \(\lambda^3\notin\{1,4\}\bmod71\). Their two distinct first smoothing digits are
\[
               -4(t/p)/C_*\equiv 42,\ 16\pmod{71},
\]
respectively. Thus even exact gaps, actual root injectivity, the common \(T\), common lifted shift, and a pinned genuine Jacobi phase do not identify the first vanishing branch digit. A valid cycle/return-map bridge would need new input beyond these pointwise constraints.

As a diagnostic formula, before imposing additional scalar constraints,
\[
    C_*(x,y,z,w)=12w^2+4\kappa\left(1-\frac{x-y}{z-w}\right),\qquad
    \partial_x\partial_w C_*=-\frac{4\kappa}{(z-w)^2}.
\]
This ambient nonidentity distinguishes \(C_*\) from a sum of separate endpoint potentials, although at fixed \(\lambda\) it depends on just \(w\); it is not itself a cancellation theorem. Likewise no claim is made that the original graph or signed phase is obliged to see this deformation digit.

[Exact regression](../experiments/check_support_smoothing_fixed_gap_obstruction.py) keeps all eight named roots and checks the actual integer and modular selectors, not merely a residue model or a simulated carry. The scalar main proof remains open.
