# A composite geometric sieve on all three free true chord scores

Work on the **same** affine-height/hereditary power-counterexample source of [the primitive-axes reduction](support-primitive-rectangle-axes.md). Let the four genuine nonzero integer chord scores \(x_1=a,x_2=b,x_3=c,x_4=d\) satisfy \(a-b=c-d=t,\ a-c=b-d=u\), and put \(r(v)\le n^{o(1)},\ \sum r\le n^2\) for the true binary multiplicities. We count actual ordered eight-root equalities, not points filled into an ambient box. Write \(T\ge n^{5+\delta}\). A sector is *paid* if its total is \(O(Tn^{-c})\) for some fixed \(c>0\); \(M=n^{O(1)}\). All degrees below are bounded by fixed constants, coefficients have height \(n^{O(1)}\), and \(\gamma>0\) is fixed.

**Theorem.** For two prescribed nonzero primitive integer polynomials \(F,G\) in the three free scores, relatively prime over \(\mathbf Q[a,b,c]\) **after** replacing \(d=b+c-a\), the sector
\[
             \gcd\bigl(|F(a,b,c)|,|G(a,b,c)|\bigr)\ \ge n^\gamma
\]
is paid, including simultaneous exact zeros. The modulus may vary per tuple and be arbitrarily composite, including deep singular prime powers. The polynomials may depend on the whole source but not on each individual tuple. A subpower menu of bounded-complexity tests is allowed. This is not an unrestricted bound on the target moment for the original input.

In particular if \(p\mid a-b\) is a native mark, then ANY one additional prescribed large-prime congruence \(p\mid H(a,b,c)\) is collectively paid, unless \(a-b\) divides \(H\) in the rational polynomial ring (use primitive \(H\)). The analogous statement holds at a switched mark \(q\mid a-c\). Neither permits a freely chosen equation at every prime or an uneliminated dependence on individual endpoints. Below we account for numerical contents so this remains uniform when the input coefficients drift.

## 1. A fixed-modulus hypersurface, using exact positive pair masses

Write \(S(\alpha)=\sum_{x\in A} e(\alpha P(x))\), and \(\mathrm{Av}_m\) for averaging over translates by multiples of \(1/m\). Thus \(\mathrm{Av}_m|S|^2=N_0+U_m\), with \(N_0=n\) on our injective sector and \(U_m\) the nonzero m-divisible chord phase. For ANY ONE fixed, polynomial-height \(m\ge n^\rho\), and any residue of \(t\), the true marked count is bounded by
\[
 N_m=\int |S|^4\,\mathrm{Av}_m |S|^4
 \ \le \int |S|^6\,\mathrm{Av}_m |S|^2
 \ \le n\int |S|^6+T^{3/4}\|U_m\|_4 .
\]
The first bound follows by Fourier projecting the square of the actual four-root subtotal multiplicities: the residue modulation can be dropped because the integral kernels \(|S(\alpha)|^4 |S(\alpha+j/m)|^4\) are nonnegative. At zero residue there is equality if zero chords are admitted. The middle inequality is \(X^4Y^4\le (X^6Y^2+X^2Y^6)/2\) and translation invariance. By the [affine divisor estimate (4)](extremal-affine-long-primitive-reduction.md), \(\|U_m\|_4^4\le n^{o(1)}T\min(M,m^{1/3})^{-\epsilon}W_m/n^2\) with \(W_m\le n^2\); the sixth moment is at most \(n^{4+o(1)}\) by the fourth moment and the supremum. Thus \(N_m\) is paid. The same holds on the \(u\) axis.

At a fixed actual \(u\), let \(R_u(b)=r(b)r(b-u)\), \(V_u=\sum R_u\), \(B_u=\max_j\sum_{b\equiv j\bmod m}R_u(b)\). Then \(\sum V_u^2\le T\), and \(\sum B_u^2\le N_m\): expanding one maximum bin squared gives true pairs with \(b-b'\equiv0\bmod m\). Even if each actual \(a,c=a-u\) independently predicts \(J=n^{o(1)}\) residues of \(b\bmod m\), the total is \(\le J\sum V_uB_u\le J\sqrt{TN_m}\). Likewise predict \(a\) from \(u\), by exchange of pairs. This is an *integrated*, integer-orthogonality estimate for one fixed modulus, not a pointwise bound by the much smaller many-modulus kernel.

It follows that **any one primitive nonzero polynomial \(H(b,a,u)\)** vanishes modulo a fixed \(m\ge n^\rho\) only at paid cost. Eliminate one coordinate at a time, first \(b\), then \(a\), then \(u\); at these steps use respectively arbitrary forecasts conditioned on \((a,u)\), on \(u\), or an ordinary fixed residue. For an active variable \(y\) with degree \(k\ge1\), specialize the other coordinates and put \(e=\gcd(m,h_0,\ldots,h_k)\) for its evaluated coefficients. If \(q=m/e\ge\sqrt m\), the evaluated polynomial divided by \(e\) has a unit coefficient at each prime dividing \(q\). By the elementary [prime-power interpolation lemma](support-primitive-rectangle-axes.md), its roots occupy at most \(k^{\omega(q)}\) classes modulo \(\prod_{\ell^v\parallel q}\ell^{\lceil v/k\rceil}\ge q^{1/k}\). Nonzero constant specializations have no roots in this branch. The possible \(e,q\) are divisors of the *fixed* m, hence a subpower menu. If \(e>\sqrt m\), all coefficient polynomials vanish modulo \(e\). Assign each full prime power of \(e\) to one nonzero coefficient polynomial whose integer content is a unit there (such a coefficient exists by global primitivity). A product \(e_j\ge e^{1/(k+1)}\) is assigned to a single coefficient. Its primitive part thus vanishes at the lower-dimensional coordinates mod \(e_j\mid m\); recurse. Skip inactive variables; a primitive nonzero constant is a unit. The integral change between \((a,b,c)\) and \((b,a,u)\) preserves primitivity. All depth and losses in positive exponents are bounded in terms of degree and dimension.

## 2. Two single-corner unary factors

For distinct slots \(i,j\) and prescribed primitive nonconstant unary \(A_i,A_j\), any large \(\gcd(A_i(x_i),A_j(x_j))\) is paid. This concerns individual binary scores, not the two four-root shifts in the predecessor. A fixed exact value in one corner costs \(n^{4+o(1)}\) by choosing two other chords and determining the last, so remove zero cases. As in the preceding interpolation proof, for \(s\mid A_i(x_i),A_j(x_j)\) use pitch \(m=\prod\ell^{\lceil v_\ell(s)/D\rceil}\), \(D=\max(\deg A_i,\deg A_j)\). For fixed \(m\) each restricted slot occupies subpower-many classes even after union over precursor \(s\) (at most \(D^{\omega(m)}\) possibilities).

Put \(W_m=\sum_z \#\{x:P(x)\equiv z\bmod m\}^2-N_0\) and choose \(0<\tau<\delta/3\). The heavy menu \(W_m>n^{1+\tau}\) has at most \(n^{1-\tau+o(1)}\) entries, by attaching \(m\) to a nonzero actual chord. For \(k_g=\Pi_{m,g}|S|^2\), one has \(|k_g|\le k_0=N_0+U_m,\ \sum_g|k_g|^2=\mathrm{Av}_m |S|^4\). With two fixed slot residues, the other two slots form a translated/reflected matching modulo m. Bounding the first two phases by \(k_0^2\) and summing the last two by Cauchy gives the integrated majorant \(\int (N_0+U_m)^2|S|^4\); its sum over the heavy menu has fixed power saving by [the common-modulus budget](support-primitive-rectangle-axes.md#2-the-common-modulus-budget). For light \(m\), the first restricted true score \(x_i\) attaches \(m\mid A_i(x_i)\) in divisor-many ways. Take a different free unrestricted chord, choose \(x_j\) in its light predicted rows (at most \(n^{1+\tau+o(1)}\) actual chords), and determine the last score exactly. Cost \(n^{5+\tau+o(1)}\). This proves the assertion for any two of the four slots.

## 3. Six eliminants, paying bad numerical contents

Any three corners are unimodular integral coordinates on the exact rectangle hyperplane. For each of the six unordered pairs \(i,j\), eliminate one remaining free variable \(z\) from \(F,G\). When both involve \(z\), the Sylvester resultant \(\mathcal R_{ij}(X_i,X_j)\) is nonzero by Gauss's lemma over \(\mathbf Q(X_i,X_j)\) and belongs to their integral ideal. Otherwise choose one nonzero equation independent of \(z\) as eliminant. Consequently \(s\mid F,G\) implies \(s\mid \mathcal R_{ij}(x_i,x_j)\). Their degrees and logarithmic heights are controlled by bounded-size determinants. Exact \(\mathcal R_{ij}(x_i,x_j)=0\) is paid: pin \(x_i\); except at the boundedly many identically vanishing slices there are boundedly many \(x_j\), and choosing one more chord determines the last. Exceptional fixed \(x_i\)'s were already paid. This also pays simultaneous exact zeros of \(F,G\).

Write each eliminant as integer content times powers of distinct primitive irreducible factors, each multiplicity at most a common \(L=O_D(1)\), with \(L\ge1\). Let \(R_{ij}\) be the squarefree product, 1 if empty. Factor heights remain polynomial: fixed-degree Kronecker substitution and the one-variable factor bound from root/leading-coefficient size suffice. For each orientation write
\[
 R_{ij}(X_i,Y)=A_{ij}(X_i) B_{ij}(X_i,Y),
 \qquad D_i(X_i)=\prod_{j\ne i} A_{ij}(X_i)\operatorname{Res}_Y(B_{ij},\partial_Y B_{ij})(X_i),
\]
where \(A_{ij}\) contains all factors independent of \(Y\), and take the resultant 1 when \(B_{ij}=1\). Otherwise \(B_{ij}\) is squarefree over \(\mathbf Q(X_i)\) in \(Y\). Each \(D_i\ne0\) has bounded degree and polynomial height. Denote its primitive part by \(D_i^*\); remove boundedly many exact zero values of \(D_i(x_i)\).

Let \(C_*\) be the product of all absolute nonzero numerical contents of the raw \(\mathcal R_{ij}\) and \(D_i\). If \(g=\gcd(s,C_*)\ge n^\theta\), the single hypersurface \(F\equiv0\bmod g\) is paid by §1: \(g\) belongs to a **fixed** subpower divisor menu. Otherwise \(g<n^\theta\), and \(s_1=s/g\) divides each evaluated raw primitive eliminant. Hence
\[
        s_2=\prod_{\ell^v\parallel s_1}\ell^{\lceil v/L\rceil}
        \ge s_1^{1/L},\qquad s_2\mid R_{ij}(x_i,x_j)\quad\text{for all six pairs}.
\]
This is a valuation inequality even for repeated/locally ramified factors. A constant eliminant leaves no large \(s_2\). Also \(\gcd(s,\operatorname{cont}D_i)<n^\theta\), independently of whether \(s_1\) is still divisible by primes in \(C_*\).

## 4. Recover two bounded residue marginals on one and the same composite divisor

Use §2 to remove \(\gcd(D_i^*(x_i),D_j^*(x_j))\ge n^\theta\) for every pair (unit primitive parts impose nothing). For each prime factor of \(s_2\), assign its **whole** power in \(s_2\) to the slot \(k\) maximizing the valuation of \(D_k^*(x_k)\). One slot receives a product \(m\ge s_2^{1/4}\ge n^{(\gamma-\theta)/(4L)}\). At the other three slots \(i\ne k\),
\[
 \gcd(m,D_i^*(x_i))\mid\gcd(D_i^*(x_i),D_k^*(x_k)),\qquad
 \gcd(m,D_i(x_i))\le n^{2\theta}.
\]
Call these slots clean. All six \(R_{ij}\) vanish modulo the **same** \(m\).

Fix a clean residue \(x_i\bmod m\). For each \(j\ne i\), let \(e=\gcd(m,A_{ij}(x_i))\le n^{2\theta}\). Then \(m/e\mid B_{ij}(x_i,x_j)\). When \(B_{ij}=1\) this is impossible for \(m>n^{2\theta}\). Otherwise the integral resultant identity implies that every evaluated root's derivative has gcd with \(m/e\) bounded by \(\gcd(m/e,\mathrm{Res}(x_i))\le n^{2\theta}\). For \(\ell^v\parallel m/e\) let \(h=\min(v,v_\ell(\mathrm{Res}(x_i)))\). If \(v\le2h\), trivially at most \(\ell^{2h}\) residues occur. If \(v>2h\), each approximate root has derivative valuation \(\le h\); Newton–Hensel lifting gives an actual \(\mathbf Z_\ell\) root congruent to it mod \(\ell^{v-h}\) since the residual valuation exceeds twice the derivative valuation. At most \(\deg B\) such roots exist, yielding at most \((\deg B)\ell^h\) residues. This argument uses the *symbolic* integral resultant identity even at a specialized leading-coefficient drop (a specialized zero polynomial either has no clean residue or is covered by the trivial branch). CRT and lifting from \(m/e\) to \(m\) give at most
\[
               e D^{\omega(m)}\gcd(m/e,\mathrm{Res}(x_i))^2
                        \le n^{O_D(\theta)+o(1)}
\]
possibilities for \(x_j\bmod m\). Thus **one clean corner residue determines the whole four-corner residue tuple with this bound**.

For a heavy \(m\), separate the bounded choices of two clean slots \(i,j\). Bound the other two phase factors by \(k_0^2\). On the allowed residue tuples each of \(x_i,x_j\) now has degree at most \(n^{O_D(\theta)+o(1)}\), counting whole tuples over the residue, not just distinct partners. Cauchy bounds the sum of the two remaining phase factors by this degree times \(\mathrm{Av}_m |S|^4\). Modular enlargement is valid before taking absolute values because integrated counts are nonnegative. Sum the heavy-menu majorant from §2. For light \(m\), choose an actually clean \(i\) and any other corner \(j\), and fix their true scores. The nonzero integer \(\mathcal R_{ij}(x_i,x_j)\) attaches \(m\) divisor-many ways, then a third slot lies in at most \(n^{O_D(\theta)+o(1)}\) light rows by this clean-coordinate recovery, and the last score is exact. Cost \(n^{5+\tau+O_D(\theta)+o(1)}\).

To avoid a circular use of saving, fix \(\tau<\delta/3\), use \(m\ge n^{\gamma/(8L)}\) for \(\theta<\gamma/2\), and take \(\theta\) sufficiently small against the *resulting* heavy-menu saving, \(\gamma/(8L)\), and \(\delta-\tau\). All preliminary exclusions at threshold \(\theta\) give their own positive powers and are not multiplied by \(n^{O_D(\theta)}\). This proves the theorem. Original two-colour reciprocal floors and labels survive exactly as in the predecessor.

**Outside comparison.** [Bhargava, Theorem 3.3 of *The geometric sieve*](https://arxiv.org/pdf/1402.0031#page=11) applies to a full dilated lattice region and a fixed subscheme of codimension at least two, detecting a large **prime**. Its ambient point count does not control our sparse, positively weighted eight-root records, nor a large composite with only small prime factors. The true-row/height argument and the common-composite-divisor selection address those two differences directly; no generic uniform distribution is assumed. [Exact finite checks](../experiments/support_corner_ideal_sieve.js). The general scalar bound is still **OPEN**: no theorem yet forces an independent, bounded-menu additional equation in the surviving data.
