# Score-free deletion of all bounded-degree modular graph sections

**An absolute actual-record cutoff, not an inverse or the scalar main theorem.** Fix a bound \(D\) on the physical degree of a graph section. In a non-pure depressed native scalar record
\[
 u=f(a)+f(b)-f(c)-f(d)\ne0,\quad f(T)=T^3+\kappa T,\quad
 k=f(a)+f(b)-f(c),\quad \kappa\ne0 ,
\]
suppose a prime mark \(p\mid u\) has injective reduction on the actual root support (or uniformly bounded actual multiplicity per residue). Form the triple surface \(f(X)+f(Y)+f(Z')=k\), with \((X,Y,Z')=(a,b,-c)\). After allowing finitely many choices of roles, all marked rows for which its reduction belongs to a geometric physical-degree-\(\le D\) *section of a physical coordinate pencil* can be removed at the original \(O_{\eta,D}(M^\eta n^5)\) eighth scale. This includes any coefficients of the section in \(\overline{\mathbb F_p}\), with no chart height or supplied menu. Moreover for formal **polynomial** sections this holds without a degree bound, with a direct nonzero cut of degree at most \(24\).

A section here means the whole formal graph \(z\mapsto(X(z),Y(z),Z'=-z)\), satisfying the equation as an identity of rational functions. A finite set of real or modular samples does not itself give such a section. The coordinate direction and the marked prime are data-dependent, not newly chosen by Chebotarev. This is separate from [two-sheet projections](support-nonpure-two-sheet-physical-poles.md), where moving families really exist.

## 1. Geometry: finite charts at each good exact score

At \(\kappa=1\) and \(C C_2\ne0\), the [elliptic model calculation](support-nonpure-cubic-pencil-sections.md) gives three \(I_2\)'s, six \(I_1\)'s, geometric MW rank five, and height at least \(1/2\) for any nonzero section. An image of degree \(e\) meets the exceptional zero section with intersection at most \(e\): this is the multiplicity of the image at the base point blown up to create that section. The height formula therefore gives a height bound \(2+2e\). Equivalently the sections have squared Euclidean norm at most \(2+2e\) in a positive definite rank-five lattice of squared minimum \(1/2\). Packing bounds their number uniformly by \(O((e+1)^{5/2})\) as in [the modular-section note](support-uniform-full-line-galois.md#5-explicit-generators-in-every-d0-modular-type), and here we initially need this only over \(\overline{\mathbb Q}\). In particular each fixed smooth score has finitely many bounded-degree **geometric** graph sections, even if some of them are not rational over the coefficient field.

## 2. Eliminate a score-free characteristic-zero locus, then reduce the certificate

Work first with \(\kappa=1\). Represent an affine chart by \(X=A(z)/T(z),\,Y=B(z)/T(z)\) with numerator/denominator polynomials of degree at most \(D\). Any geometric section of physical degree at most \(D\) admits this form: its normalization is \(\mathbb P^1_z\) and the physical coordinate forms in this parameter have degrees at most \(D\). At a finite affine point the representation can be chosen with \(T(z_0)\ne0\) by clearing denominators and cancelling a common factor.

Introduce the coefficients of \(A,B,T\), a score \(k\) and true-space coordinates \(X_0,Y_0,Z'_0\) as variables, with \(z_0=-Z'_0\). Impose the coefficient equations of the formal identity
\[
 A^3+B^3+(A+B)T^2-(z^3+z+k)T^3=0
\]
and the actual evaluation equations \(A(z_0)=X_0 T(z_0)\), \(B(z_0)=Y_0 T(z_0)\). Use one inverse variable to require \(T(z_0)(4+27k^2)(4+3k^2)\ne0\). These are finitely many integral equations, depending only on \(D\).

In characteristic zero every such solution evaluates on a geometric physical chart of degree at most \(D+1\) (the added coordinate \(-zT\) increases the displayed degree at most one). For each fixed smooth \(k\) the image of the evaluation is thus contained in a finite union of curves by §1, regardless of coefficient-representation redundancy. Allowing \(k\) to vary adds at most one dimension to that constructible image. After projecting away \(k\) its closure in three-space still has dimension at most two. Consequently a nonzero \(H_D(X_0,Y_0,Z'_0)\in\mathbb Z[X_0,Y_0,Z'_0]\) vanishes on the entire image over \(\overline{\mathbb Q}\). For example a nonzero elimination polynomial exists over \(\overline{\mathbb Q}\); take its nonzero product over conjugates in a finite Galois extension containing its coefficients, then clear rational denominators.

By the Nullstellensatz some power of \(H_D\) is in the ideal of the displayed integer equations over \(\overline{\mathbb Q}\); the finitely many linear coefficient equations of a chosen representation can then be solved over \(\mathbb Q\). Clearing its **constant** denominators gives an ideal membership \(N_D H_D^r\) in the integral ideal, for a fixed nonzero integer \(N_D\). For every \(p\nmid N_D\) the same \(H_D\) now vanishes on every such formal geometric section position over \(\overline{\mathbb F_p}\). This passage uses a characteristic-zero certificate, not an unjustified claim that a fibrewise eliminant computed separately at each \(p\) has a common integral lift.

For arbitrary nonzero \(\kappa\), choose \(\alpha^2=\kappa\) over the algebraic closure and divide all three physical coordinates by \(\alpha\), dividing \(k\) by \(\alpha^3\). This exactly sends the surface to the \(\kappa=1\) calculation and preserves the degree and graph property. Writing \(d_H=\deg H_D\), put
\[
 F_{\kappa,D}(x)=\kappa^{d_H}H_D(x/\alpha)H_D(-x/\alpha),\qquad x=(X,Y,Z').
\]
This is a nonzero integer polynomial for every nonzero integer \(\kappa\), with bounded degree and polynomial height for polynomial-height \(\kappa\): sign symmetry leaves only even powers of \(\alpha\) and no negative powers after multiplying. At every \(p\nmid N_D\kappa\), any point on a bounded-degree geometric section of a good fibre satisfies \(F_{\kappa,D}(x)=0\bmod p\). Include the other physical directions by a finite product of permuted \(F_{\kappa,D}\)'s, which remains nonzero.

## 3. Convert the score-free polynomial to the original record count

For a true integral triple \((a,b,-c)\), all possible marked rows in the graph-chart stratum satisfy \(p\mid F(a,b,-c)\) for a **single** nonzero integer polynomial \(F\) of bounded degree and polynomial height. Multiply the polynomial of §2 by \(6 N_D\kappa\) and the polynomial \(C(k)C_2(k)\) with \(k=f(a)+f(b)-f(c)\), so marks in the finitely many excluded characteristics and bad fibres are included too. The resulting polynomial is nonzero in triple space; in particular the factors \(C(k),C_2(k)\) are not identically zero. For every fixed \(\kappa\ne0\):

* If \(F\ne0\) at the actual triple, it has only \(O_\eta(M^\eta)\) prime divisors. For each divisor \(p\) which is a native mark for a row, \(p\mid u\) gives \(f(d)=k\bmod p\), hence at most three \(d\) residues. Actual root injectivity (or bounded residue multiplicity) gives only \(O(1)\) true \(d\)'s. The \(n^3\) original triples therefore give \(O_\eta(n^3 M^\eta)\) marked rows here.
* If \(F=0\) exactly, the grid bound supplies \(O_D(n^2)\) true triples. Give each any of the \(n\) true fourth roots; its nonzero exact \(u\) has only \(O_\eta(M^\eta)\) prime divisors. The same bound follows. The coefficient \(\kappa\) need not be fixed as \(M\) grows.

The total is \(O_{\eta,D}(n^3M^\eta)\) actual labeled rows. Any such row mates against at most \(O_\eta(n^2M^\eta)\) other actual rows at the same exact scalar \(u\): fix two opposite-sign physical slots, then the remaining nonzero binary difference has divisor-many options and the off-diagonal zero difference is a definite Eisenstein norm. Repeated roots and zero layers are the separate standard scalar strata. Allocating the epsilons in advance gives the claimed original \(O_{\eta,D}(M^\eta n^5)\) bound. There is no claim of root-injective coverage outside the stated marked support.

## 4. Unconditional degree bound for *polynomial* chart identities

Here no elimination or \(D\) is needed. Work over any field of characteristic not \(2,3\) with \(\kappa\ne0\). Suppose \(X(z),Y(z)\) are polynomials and \(f(X)+f(Y)=h(z)\). Set \(s=X+Y\), \(v=X-Y\). Then 
\[
 h=\tfrac{s}{4}(s^2+3v^2+4\kappa),\qquad
 v^2+\tfrac{s^2}{3}=\tfrac43(h/s-\kappa).
\]
In particular \(s\ne0\) divides \(h\). If \(e=\max(\deg X,\deg Y)>1\), then \(\deg s=e\): otherwise \(\deg v=e\) and the first equality has degree at least \(2e>3\). Thus \(2\le\deg s=e\le3\). The second right-hand side has degree at most one. Comparing leading terms requires \(\rho^2=-1/3\) in the field. Factoring the left as \((v-\rho s)(v+\rho s)\), one factor has degree \(e>1\); the other must be identically zero. Hence
\[
       s=h/\kappa,\qquad v=\pm\rho s .
\]
These two sections really exist over fields with \(\sqrt{-3}\); they are the third intersections of the two conjugate infinity tangents, equivalently the pair \(\pm 2Q\) for the infinity point \(Q\). For the cutoff it suffices that \(X^3+Y^3=0\) on either. Every other polynomial chart is an affine line (the graph has \(z\) degree one). In particular for \(p\equiv2\bmod3\) even arbitrary-degree polynomial graph identities are just affine lines. If \(h\) has one rational root in that field, the only such lines are the two split-root lines from the earlier Picard computation; an unknown line would make all three distinct root assignments rational on its three cancellation-plane intersections. The full cut below does not require this Galois argument.

For an affine line through a triple \(x=(X,Y,Z')\), its nonzero projective direction \((v_1,v_2,v_3)\) is a common zero of
\[
         \sum_i v_i^3,\qquad
         \sum_i x_i v_i^2,\qquad
         \sum_i(3x_i^2+\kappa)v_i
\]
by expanding the actual cubic along the line. Their homogeneous resultant \(R_\kappa(x)\) is an integer polynomial of degree at most \(3+12=15\) in \(x\), by multihomogeneity in the quadratic and linear coefficients. It is nonzero at a diagonal witness \(x=(r,r,r)\) with \(r\ne0,\ 3r^2+\kappa\ne0\): a simultaneous direction would have sum, sum of squares and sum of cubes all zero, so Newton's relation forces product zero, and the two remaining opposite entries then also vanish. Thus
\[
                  R_\kappa(x)\prod_{i<j}(x_i^3+x_j^3)
\]
is a nonzero degree-\(\le24\) score-free constraint on all polynomial-chart positions along any physical coordinate direction. Its characteristic-two/three exceptions can be included in the constant factor as before, and the same count of §3 applies. This direct argument does not use coefficient height of a curve or bound its polynomial degrees in advance.

[Exact regression](../experiments/check_support_modular_graph_sections.py) checks the scaling norm, the direction equations and explicit genuine cubic-polynomial sections. The bounded rational-chart cutoff is by geometric finiteness and integral ideal membership, not by a numerical table. No statement here forces a fixed-power scalar excess into a bounded-degree graph or removes genuinely multi-sheet charts.
