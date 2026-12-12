# All prescribed true-row three-point progressions can be pruned

**Conditional near-six obstruction, not an eighth-moment proof.**
Let \(f(X)=AX^3+BX^2+CX+E\), \(\kappa=3AC-B^2\), and use the near-six low-fold hypotheses, common kernel and good raw rows in [rigid second-digit lifts](original-rigid-second-digit-lifts-and-cube-exclusion.md). Thus \(M=n^{2+o(1)}\), \(S=f(X)\) for a true integer set \(X\), \(|kS|\le n^{2+o(1)}\) at every fixed order, \(p\asymp P=n^\beta\), \(m=n/p\), and \(H=1+M/p^2=m^{2+o(1)}\). A sufficiently large fixed fold \(Z=\ell S-\ell S\) has a common actual kernel
\[
 K=\{z/p^2:z\in Z,\ p^2\mid z\},\qquad |K|\le m^2 n^{o(1)}
\]
at almost every prime of the bank. As usual, \(\ell\) can be fixed large enough for every finite list of relations below. On every good row \(r\bmod p\), \(x=r+pt\), \(u=t\bmod p\), the genuine map \(x\mapsto u\) is injective and \(3Ar+B\) is a unit modulo \(p\). These two conditions do not require a color. The only extra condition involving colors, when mentioned, is the same prime avoiding the true nonzero deep kernel.

Let \(a,b>0\) be fixed integers and \(s=a+b\). Consider three **distinct actual roots in the same good row** whose digits satisfy \(a u_0+b u_2=s u_1\bmod p\). Set \(z=x_1\) and
\[
 D= a x_0+b x_2-sz=p^2 c,\qquad
 F=a f(x_0)+b f(x_2)-s f(z)=p^2 k .
\]
Both divisions are exact: the digit equation first gives \(p^2\mid D\), then the Taylor expansion at \(r\) gives \(F=f'(r)D\bmod p^2\). In particular \(|c|\ll_{a,b} H\) and \(k\in K\). All claims below count or remove **actual roots**, not abstract modular possibilities.

## 1. Asymmetric coefficients: irreducible cubics

For \(a\ne b\), the total number of these ordered progressions at a good prime, summed across **all** raw rows, is
\[
                         \ll_{f,a,b,\epsilon} H|K|M^{1/3+\epsilon}.          \tag{1}
\]
The unequal-box estimate below improves the exponent at this height: for any fixed \(2-\sqrt5/2<\beta<1\), they can all be destroyed by deleting one chosen root from each occurrence, at a power-small total cost.

Put \(X_0=z+D/s,\ Y=3AX_0+B,\ W=x_2-x_0=pw\). The exact centered positions are \(x_0=X_0-(b/s)W,\ x_2=X_0+(a/s)W\). Taylor expansion at \(X_0\), and \(3Af'(X_0)=Y^2+\kappa\), give
\[
 \begin{split}
 G(Y,w)={}&cY^2+\left(\alpha w^2-\frac{3A p^2 c^2}{s}\right)Y
                  +\gamma p w^3+c\kappa+\frac{3A^2p^4c^3}{s^2}-3Ak=0,\\
 &\alpha=\frac{3Aab}{s},\qquad \gamma=\frac{3A^2 ab(a-b)}{s^2}.
 \end{split}                                                               \tag{2}
\]
For \(c=0\), (2) becomes \(w^2(\alpha Y+\gamma p w)=3Ak\).
If \(k\ne0\), a fixed denominator clear shows that \(w^2\) divides a fixed nonzero constant multiple of \(k\), so divisor-many \(w\) and corresponding \(Y\) occur. If \(k=0\), then \(w\ne0\) and the linear factor forces \(Y=0\bmod p\), contrary to \(Y\equiv3Ar+B\bmod p\). This last argument applies also to signed raw sets; no Jensen inequality is needed.

For \(c\ne0\), the cubic polynomial \(G\) is absolutely irreducible. In a factorization, the constant nonzero leading coefficient of \(Y^2\) forces two polynomial roots in \(Y\) over \(\mathbb C[w]\); no nonconstant \(w\)-only factor is possible. Their sum has degree two and their product degree three, so one root is affine (degrees one and two). Write it as \(t_1w+t_0\). The \(w^3,w^2,w\) coefficients consecutively give
\[
 t_1=-\gamma p/\alpha\ne0,\qquad
 t_0=-c t_1^2/\alpha,\qquad
 2c t_0=3A p^2 c^2/s .
\]
The first two make \(t_0,t_1\) real and the two sides of the last equation have opposite signs, since \(\alpha=3Aab/s\). Contradiction. Apply [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) to the integral coordinates \(sY,w\), whose absolute sizes are \(O_{f,a,b}(M)\). The coefficient-uniform count of integral points on this irreducible degree-three plane curve is \(O_\epsilon(M^{1/3+\epsilon})\) for each \((c,k)\). Both roots \(x_0,x_2\) are recovered, as is \(z\). Summing the true common kernel proves (1). In the current critical height one may instead apply [Browning–Heath-Brown, equation (3)](https://arxiv.org/pdf/math/0506497#page=2) to the homogenization at primitive integer points \((1,w,sY)\) in a box with side bounds \(1,O(M/p),O(M)\). The nonzero \(Yw^2\) monomial gives \(T\gg M(M/p)^2\) in their notation, so each \((c,k)\) costs at most \(n^{(2-\beta)/(3-\beta)+o(1)}\). The summed exponent is
\[
          \frac{2-\beta}{3-\beta}+4(1-\beta)+o(1)<1
                 \qquad\text{if}\quad \beta>2-\sqrt{5}/2 .
\]

Any fixed three-place relation of nonzero integer weights summing to zero can be reordered and multiplied by \(-1\) to obtain two positive endpoint weights and a negative middle weight. Thus the asymmetric part of this assertion does not privilege a particular orientation.

## 2. Symmetric coefficients: a factor and a bank-level exception

Take the ordinary three-term progression \(a=b=1\). Use \(W=x_2-x_0\), \(Y'=6Az+3AD+2B\). The [true repeated-direction identity](original-rigid-repeated-direction-ladder-charges.md) reads
\[
  12AF-\bigl(4D\kappa+3A^2D^3\bigr)
                    =Y'\bigl(3A W^2+2(3Az+B)D\bigr).                       \tag{3}
\]
When the left side is nonzero, for fixed \((c,k)\) signed divisors specify \(Y'\), hence \(z\), and then \(W^2\) gives at most two ordered choices. **Over all rows and directions** these progressions cost \(H|K|n^{o(1)}\), power-small at every \(\beta>4/5\). The zero case has \(c\ne0\), since \(Y'\equiv2(3Ar+B)\ne0\bmod p\) and \(W/p\ne0\bmod p\) for distinct digits. It forces
\[
                 12AF=g_c(p),\qquad
                 g_c(X)=4\kappa c X^2+3A^2c^3 X^6 .                         \tag{4}
\]
This is a nonzero leading coefficient, uniformly fixed degree-six polynomial for each nonzero true \(c\).

For each nonzero \(c\), let \(\mathcal P_c\subset[P,2P]\) be the actual primes where (4) occurs. An elementary additive-energy argument can use all the different \(c\)'s at once. The number of ordinary integer 2-cubes \((v,v+h,v+j,v+h+j)\) in \(\mathcal P_c\) is at least \(|\mathcal P_c|^4/O(P)\), by Cauchy on the pair sums. The cubes with a zero direction total \(O(|\mathcal P_c|^2)\). Thus for \(|\mathcal P_c|\ge C_1\sqrt P\), with a large enough absolute \(C_1\), at least \(\gg|\mathcal P_c|^4/P\) are nondegenerate. On this entire positive interval \(g_c''\) is of a fixed nonzero sign for large \(P\); indeed \(g_c''(v)=c(8\kappa+90A^2c^2 v^4)\). The mixed difference of a nondegenerate 2-cube is therefore nonzero, by integrating this derivative over the genuine rectangle.

For a prescribed **nonzero integer** output \(\Delta_h\Delta_j g_c(v)=b_0\), one has \(c h j\mid b_0\). This gives \(n^{o(1)}\) choices of signed \((c,h,j)\), all together, by the divisor bound and polynomial height. With these three fixed the actual second difference is a quartic polynomial in \(v\) with nonzero leading term, so there are at most four bases. The union of all these true outputs is in one fixed multiple of \(S-S\) scaled by \(12A\) and has cardinality \(n^{2+o(1)}\). It follows that
\[
  \sum_{|\mathcal P_c|\ge C_1\sqrt P} \frac{|\mathcal P_c|^4}{P}
        \ll n^{2+o(1)},\qquad
  \#\bigcup_c\mathcal P_c
        \ll H\sqrt P+H^{3/4}P^{1/4}n^{1/2+o(1)} .
\]
The last step is Hölder, including the smaller sets separately. For \(\beta>8/9\) this is \(o(P/\log P)\), with a fixed power margin in the terms just displayed. Thus almost every prime in that bank has **no zero case in any true row**, and deleting the middle roots of the nonzero cases of (3) costs \(m^4 n^{o(1)}\) genuine roots globally, not \(m^4\) for each \(r\). The proof even works without a small-color condition.

For comparison a direct fixed-\(c\) Hua 16th moment argument gives \(|\mathcal P_c|\ll n^{1/8+o(1)}P^{3/4}\) and needs the narrower range \(\beta>17/18\) after summation. In the improved bank count, **the same nonzero true output has divisor-many possible \(c\)**. Treating each \(c\) as a separate host of size \(n^{2+o(1)}\) loses that improvement.

Two refinements illustrate the boundary:

* If \(\kappa=0\), (4) is divisible by \(p^6\) at once and \(F\ne0\). On a single color the score difference is divisible by the small prime as well; the genuine deep-kernel choice forbids it for **every** good \(p\) from \(\beta>4/5\).
* At one typical prime with \(\beta\) sufficiently close to one, a direct alternative needs no removal of any bank primes. The zero case has \(z=-(W/p)^2/(2c)-B/(3A)\). Split the true integer parameter \(W/p\) modulo \(6|Ac|\), obtaining an integer quadratic graph on each nonempty class. Its original width is \(O(pH)\) and a containing parameter interval after this split has length \(\gg p\). Apply the [true polynomial chart occupancy](original-curved-chart-power-defect-supplier.md) with the common low-doubling host \(2S\), of size \(n^{2+o(1)}\) and effective exponent below three. Taking a uniform \(\eta>0\), for instance \(\eta=1/250\) with \(\beta\) sufficiently close to one, gives total exceptional parameter count \(O(n^{1+3(1-\beta)-\beta\eta+o(1)})=o(n)\) by a fixed power, after summing all classes and \(c\). Delete these genuine centers too. The bank argument above gives the substantially wider useful range.

## 3. What is paid for a genuine four-place sum equality

For four true roots of one good row with \(u_0+u_3=u_1+u_2\bmod p\), put \(D=x_0+x_3-x_1-x_2=p^2c\) and \(F=f(x_0)+f(x_3)-f(x_1)-f(x_2)=p^2 k\). Here the signs select opposite vertices. In centered signs \(z_1,z_2=\pm1\), write the unique multilinear interpolation
\[
 x=X+pA_1 z_1+pA_2 z_2+p^2 Jz_1z_2,\qquad J=c/4,\qquad Y=3AX+B .
\]
The quantities \(A_1,A_2,J\) may have denominator four. Taking the \(z_1z_2\) coefficient of the score, with its actual integer normalization \(k\), gives
\[
 k=4J f'(X)+8Y A_1A_2+12A p^2 J(A_1^2+A_2^2)+4A p^4 J^3.
\]
Consequently
\[
 (2JY+6A A_1A_2)^2
   =36A^2(A_1^2-p^2J^2)(A_2^2-p^2J^2)+\chi,\qquad
 \chi=3AJ k-4J^2\kappa-48A^2p^4J^4.                                        \tag{5}
\]
If \(c=0\) and \(F\ne0\), the [true equal-sum divisor identity](original-rigid-cross-row-short-fibre-charges.md) pays the entire branch with \(O(|K|n^{o(1)})\) records over all rows. For a proper opposite pairing with \(c=F=0\), that identity only allows the fixed degeneracy of the depressed linear coefficient \(3A(x_0+x_3)+2B=0\); it cannot occur on the good p-rows, on reduction modulo \(p\). True endpoint permutations are diagonal and have not been charged as proper. If \(c\ne0\) and \(\chi=0\), (5) forces **exactly** the same exceptional polynomial (4), since \(J=c/4\). The single bank-level Hua argument therefore removes all such multiplicatively factorized four-place cases as well, at no additional union cost.

For \(c\ne0\), write \(S_0=(x_0+x_3+x_1+x_2)/2+2B/(3A)\) for the midpoint of the two depressed pair sums and let \(t,w\) be the sum and difference of their ordinary spans, respectively. Set \((\mathsf X,\mathsf Y,\mathsf Z)=(2S_0,t,w)/D\). Direct expansion in the depressed cubic gives
\[
  \mathsf X^2+\mathsf Y^2+\mathsf Z^2+2\mathsf X\mathsf Y\mathsf Z=\mu,
 \qquad
  \mu=\frac{16F}{3AD^3}-\frac13-\frac{16\kappa}{9A^2D^2}.
\]
For a proper modular parallelogram, \(v_p(\mathsf X)=-2\) and
\(v_p(\mathsf Y)=v_p(\mathsf Z)=-1\): the first numerator is a unit by
\(B_r\ne0\bmod p\), and \(t/p,w/p\) are twice the two nonzero digit steps up to sign. The actual \(\mathsf X,\mathsf Y,\mathsf Z\) have respective numerators \(O(p^jH)\) over denominators \(p^j c\) times fixed factors, with \(j=2,1,1\), and each numerator a \(p\)-unit. The only affine singular parameters are \(\mu=0,1\) (differentiate the displayed equation). The latter is (4); the former gives \(48AF=16\kappa c p^2+3A^2c^3 p^6\), so the same cross-parameter bank argument removes it as well. The projective closure has no singular point at infinity, since its boundary is \(\mathsf X\mathsf Y\mathsf Z=0\) and at each vertex the derivative in the homogenizing coordinate is nonzero.

Moreover every proper solution avoids every rational affine line on this surface. Indeed the cubic coefficient along a line forces at least one coordinate \(\lambda\) to be constant. The remaining two coordinates form a quadratic which contains a line over \(\mathbb Q\) only if either \(\lambda=\pm1\), or \(\mu=\lambda^2\) and \(\lambda^2-1\) is a rational square. The first alternative is incompatible with the displayed valuations. In the second write \(\lambda=a/(p^j c\,e_0)\) with \(p\nmid a c e_0\), \(e_0\) fixed and \(|a|\ll p^jH\). Then \(a^2-p^{2j}c^2e_0^2\) would be a nonnegative integer square \(b^2\). Exactly one of \(a-b,a+b\) is a \(p\)-unit, while the other must be divisible by \(p^{2j}\); both are \(O(p^jH)=o(p^{2j})\) since \(H=o(p)\). This is impossible. The same valuations directly rule out any rational affine plane equation with a \(p\)-unit coefficient of \(\mathsf X\) and all other coefficients \(p\)-integral. No claim for the remaining planes or conics follows.

For \(c\ne0,\mu\notin\{0,1\}\) this remains a genuine two-dimensional surface. One cannot apply the plane curve count of §1 to it. Fixing one actual nonzero physical crossed gap yields a binary norm/divisor receiver, but supplies no suitably small list of gaps; in the current height its natural cardinal scale can be \(M/p\). This note does not price that unrestricted four-place residual.

**What this does not do.** A polynomially small subset of the residue torus can avoid any prescribed finite list of three-point linear configurations. Even after these true prunings, an arbitrary original stock has not been forced to supply a progression or a small early secant menu. The unconditional exponent-five problem remains open.
