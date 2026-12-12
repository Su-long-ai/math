# Rigid second-digit classes exclude every fixed-degree polynomial cube

**Proved conditional obstruction on the genuine original low-fold stock; not a supplier of such a cube for an arbitrary sparse alphabet.** This extends the affine five-cube obstruction in the [rigid second-digit checkpoint](https://github.com/Su-long-ai/math/blob/2d7021ef2e4205bd205581a903752518cabbd83f/checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md) to arbitrary fixed degree, and gives a shorter one-parameter substitute.

Work on one actual good class from that checkpoint: \(x=r+p t\), restricted to one of its auxiliary small-prime colors, with true integer \(t\) and actual \(f(r+pt)\). Write \(f(X)=AX^3+BX^2+\cdots\), \(B_r=3Ar+B\), and discard \(p\mid A B_r\). We use exactly this established local input:

> For two signed shores of equal fixed length drawn from this class, \(\Delta t\equiv\Delta(t^2)\equiv0\pmod p\) implies the **integer** identities \(\Delta t=\Delta f(r+pt)=0\).

For the statements with parameter degree \(h\), the input is needed at length \(2^{2h}\) per shore. Repeated visits to a true root are allowed, since the identities are for actual finite sumsets. Nothing below replaces a lift by a canonical residue when evaluating \(f\). Let \(U\subset\mathbb F_p\) be the set of realized residues \(t\bmod p\) in this same good class and color.

## 1. Arbitrary fixed degree on a modular cube

Let \(h\ge1\) be fixed, \(p>5h+5\), \(P\in\mathbb F_p[J]\) have degree exactly \(h\). The set \(U\) cannot contain the images of all vertices of a \(5h\)-dimensional affine parameter cube
\[
                        s_0+\sum_{i=1}^{5h}\epsilon_i a_i,\qquad
                        a_i\in\mathbb F_p^\times .
\]
All directions must be nonzero; no assumption that vertices or their images are distinct is made.

Choose one actual \(t(\boldsymbol\epsilon)\) above each displayed residue \(P(s_0+\sum\epsilon_i a_i)\); the same true lift can be used on coinciding residues. In the integer ring of Boolean functions on the cube, represented by multilinear polynomials, any \((2h+1)\)-face kills the modular readings \(t\) and \(t^2\): their reductions are \(P\) and \(P^2\) evaluated on that affine parameter cube, of Boolean degrees at most \(h,2h\). The local input makes that face's mixed difference zero for the **integer** \(t\) and \(f(r+pt)\). All such faces at all bases are available, so both true Boolean degrees are at most \(2h\). Indeed the coefficient of any \(S\) of size \(\ge2h+1\) is the \(|S|\)-fold difference at the zero vertex, an iteration of \((2h+1)\)-fold differences. Choose an integer coefficient lift \(P_*(\boldsymbol\epsilon)\) of \(P(s_0+\sum\epsilon_i a_i)\), of Boolean degree at most \(h\), and write
\[
                        t=P_*+pD,\qquad \deg D\le2h .
\]
The coefficients of \(D\) are integers since all cube-vertex differences \(t-P_*\) are divisible by \(p\), and the coefficient map is integer inclusion–exclusion.

The genuine Taylor formula is
\[
\begin{split}
 f(r+pt)={}&f(r)+p f'(r)t+p^2B_rP_*^2\\
           &+p^3(2B_rP_*D+AP_*^3)
            +p^4(B_rD^2+3AP_*^2D)
            +3Ap^5P_*D^2+Ap^6D^3 .                                 \tag{1}
\end{split}
\]
In the associated graded of the Boolean ring modulo \(p\), the relations are \(z_i^2=0\). Set \(P_h=\operatorname{lc}(P)(\sum_i a_i z_i)^h\), the degree-\(h\) part of \(P_*\); denote the degree-\(2h\) part of \(D\) by \(D_{2h}\). Taking true degree \(3h\) in (1), then dividing by \(p^3\) and reducing modulo \(p\), gives
\[
                 P_h(2B_rD_{2h}+AP_h^2)=0.                          \tag{2}
\]

For clarity, multiplication by \(P_h\) is injective from degree \(2h\) to degree \(3h\) in this squarefree algebra. Rescale the variables by their nonzero \(a_i\)'s. Multiplication by \((\sum_i z_i)^h\) is \(h!\) times the matrix \(1_{I\subset J}\) for \(|I|=2h,\ |J|=3h\); identify the output with \(J^c\) to get the disjointness matrix on \(2h\)-subsets. For any subset \(E\) of size \(i\le2h\), let \(v_E(I)=1_{E\subset I}\). If \(K\) is the disjointness matrix, then
\[
 Kv_E=\binom{3h-i}{2h-i}\sum_{F\subseteq E}(-1)^{|F|}v_F .
\]
Indeed an allowed subset disjoint from \(I\) and containing \(E\) has exactly that binomial count if \(I\cap E=\varnothing\), and otherwise none. On the successive layers of the filtration spanned by the \(v_E\) of size at most \(i\), \(K\) acts by the nonzero scalar \((-1)^i\binom{3h-i}{2h-i}\). These scalars and \(h!\) are invertible modulo \(p\). The last layer spans all coordinate vectors, proving the claimed injection without any characteristic-zero transfer. It follows from (2) that \(D_{2h}=-AP_h^2/(2B_r)\).

Taking true degree \(4h\) in (1), dividing by \(p^4\), and reducing modulo \(p\), the \(p^3\) terms have degree at most \(3h\) **as actual polynomials** and do not enter. We obtain
\[
       0=B_rD_{2h}^2+3AP_h^2D_{2h}
           =-\frac{5A^2}{4B_r}P_h^4 ,
\]
which is impossible: \(P_h^4=\operatorname{lc}(P)^4(\sum_i a_i z_i)^{4h}\ne0\), by selecting any \(4h\) distinct variables, whose coefficient is a unit times \((4h)!\). For \(h=1\) this includes the degree-four coefficient \(-30A^2\prod a_i/B_r\) of the affine five-cube proof.

## 2. Short one-parameter variant

A parameter arithmetic progression of just \(3h+2\) terms also suffices, unless it starts at an explicitly exceptional point. More precisely, for any \(a\in\mathbb F_p^\times\), if
\[
                 \Delta_a^{3h+1}(P^4)(s_0)\ne0\pmod p,
\]
then \(U\) cannot contain \(P(s_0+j a)\) for every \(0\le j\le3h+1\). There are at most \(h-1\) exceptional starts for this \(a\): the displayed difference, as a polynomial in \(s_0\), has degree \(h-1\) and nonzero leading coefficient since \(p>4h\).

Choose the actual integer lift values on the progression. Every \((2h+1)\)-fold forward difference (binomial coefficients realized by repetition) gives a true zero difference in \(t\) and \(f\) by the same low modular guard. Thus both sequences on these nodes are represented by degree-\(\le2h\) Newton interpolation polynomials with integer binomial coefficients. In the ordinary monomial basis their coefficients are \(p\)-integral, since the only possible denominators divide \((2h)!\). As the true \(t\)-values agree modulo \(p\) with the degree-\(h\) polynomial \(P_*(J)=\widetilde P(s_0+Ja)\), interpolation of their difference gives \(t=P_*+pD\) with \(D\) \(p\)-integral and \(\deg D\le2h\).

Subtract the first line of (1) from the actual degree-\(\le2h\) interpolation polynomial for \(f(r+pt)\). The resulting degree-\(\le2h\) polynomial takes values divisible by \(p^3\) at all the nodes, by (1), so its coefficients in the integer binomial basis and in the \(p\)-integral monomial basis are divisible by \(p^3\). After division and reduction modulo \(p\), its values agree with \(2B_rP_*D+AP_*^3\), of degree at most \(3h\). There are \(3h+2\) distinct nodes, so this agreement is a polynomial identity over \(\mathbb F_p\). The ordinary polynomial degree bound forces \(D=-AP_*^2/(2B_r)+E\) modulo \(p\), with \(\deg E\le h\). Thus at the next order
\[
       B_rD^2+3AP_*^2D=-\frac{5A^2}{4B_r}P_*^4+\text{degree at most }3h
           \qquad(\bmod p).
\]
Take the true \((3h+1)\)st forward difference in (1) at the start, then divide by \(p^4\) and reduce modulo \(p\). The interpolation polynomial for \(f\) and all terms of degree at most \(3h\) vanish under this difference, in particular the exact \(p^3\) polynomial. The terms of order \(p^5,p^6\) are still \(p\)-negligible. The result is a nonzero unit times \(\Delta_a^{3h+1}(P^4)(s_0)\), a contradiction. For \(h=1\) a five-term affine progression of residues thus already suffices, even though the multilinear proof was formulated on a five-dimensional parameter cube.


## 3. A stronger sparse-chart consequence

If \(T\subset\mathbb F_p\) is any true finite set and \(P(T)\subset U\), then \(T\) contains no \(k=5h\) dimensional affine cube with all directions nonzero. In any abelian group a nonempty finite set without such a \(k\)-cube satisfies
\[
                      |T|\ll_k |T-T|^{\,1-2^{1-k}} .                   \tag{3}
\]
For \(k=1\) it has one element. For \(k>1\), each nonzero overlap \(T\cap(T-a)\) has no \((k-1)\)-cube with nonzero directions: otherwise shift that cube by \(a\) to finish a \(k\)-cube. Its difference set is contained in \(T-T\). Apply the induction bound to each such overlap and sum over \(a\ne0\):
\[
        |T|(|T|-1)\le |T-T|\; O_k(|T-T|^{\,1-2^{2-k}}).
\]
This gives (3). Thus this exclusion does not require a positive-density interval chart; an arbitrarily placed true parameter set of unbounded size with \(|T-T|\le |T|^{1+\varepsilon}\), \(\varepsilon<1/(2^{5h-1}-1)\), is enough. Related cube constructions for Prouhet–Tarry–Escott on small-doubling sets appear in [Croot–Mao–Yip, arXiv:2609.05061, §§1–2](https://arxiv.org/abs/2609.05061); (3) only concerns nonzero directions and does not require proper distinct cube vertices.

There is also a genuine digit-chart version of the sufficient condition. Suppose \(U\) contains occupied values
\[
 u_j=P(j)+\sum_\nu c_\nu v_\nu(j)\pmod p,\qquad 0\le j<H\le p ,
\]
with a fixed number of integer digits each within a fixed distance of a real polynomial of degree \(<h\). For \(h\ge2\), form the true graph in \(\mathbb Z/(4H+1)\times(\mathbb Z/K)^m\) as in the [actual curved-chart lift](original-curved-chart-power-defect-supplier.md), using fixed \(K\) larger than the maximum possible \(h\)th digit error. A nonzero group direction on an occupied graph cube is a nonzero **raw index** direction (there is only one graph vertex per index), hence is nonzero modulo \(p\). On each contributing \(5h\)-cube the true digits have Boolean degree \(<h\), so \(u\) has degree at most \(h\) modulo \(p\), and its top homogeneous part is exactly \(\operatorname{lc}(P)(\sum a_i z_i)^h\). The proof of §1 uses precisely those two properties of \(P_*\), and therefore forbids all such graph cubes as well, even if no entire smaller chart is described by a single exact polynomial. The graph's ambient cardinality is \(O(H)\), so (3) excludes any such occupied set with \(\gg H^{1-2^{1-5h}+\eta}\) indices for fixed \(\eta>0\). For \(h=1\) constant-sized true digit ranges can instead be frozen by finite pigeonhole before applying §1. No extension to arbitrary fractional Fourier perturbations is claimed.

**Unresolved:** A general near-six extraction does not yet give any such polynomial image, long enough parameter progression, or affine cube in the true \(U\). At the given prime scales \(U\) is very sparse compared with \(\mathbb F_p\), and it may be multiplicatively or additively dispersed. These are stronger local exclusions on true lifts, not an assertion that arbitrary \(U\) contains a forbidden pattern.

[Finite regression](../experiments/astra63_rigid_polynomial_cube.py) checks exact Kneser multiplication ranks, the top identities in several degrees, the distinct modular-power versus true integer calculations, and the exceptional-start rule on real finite progression fixtures. The asymmetric moduli, good class construction and the scalar theorem are not simulated.
