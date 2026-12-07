# Two freely moving output directions: a genuine fifth-power range for positive integer octets

The unrestricted scalar cubic eighth moment remains **OPEN**. Write \(n=|A|\), \(A\subset[-M,M]\cap\mathbb Z\), \(f\) a fixed integral cubic, \(L=M^{o(1)}\). Count original ordered integer records \(\sum_{i=1}^4 f(x_i)=\sum_{i=5}^8 f(x_i)\). For integers \(1\le B\le K\le M^{O(1)}\), retain a record if **its own eight outputs** belong to
\[
             u+s[0,K]_{\mathbb Z}+t[0,B]_{\mathbb Z}.
\]
The translate and **both integer generators** \(u,s,t\) can be chosen after seeing the entire record, separately for each; there is no externally given menu. Then its total count (or positive weight bounded by one per ordered record) is
\[
                \boxed{\quad L\,n^4(1+K)^{1/3}(1+B)^5. \quad}       \tag{1}
\]
In particular the moving long-thin rank-two branch is within the fifth-power budget whenever \(K^{1/3}B^5\le n^{1+o(1)}\). For subpower short side this allows long side as large as \(n^{3+o(1)}\). We do not prove every octet, or a positive fraction of any hypothetical excess, lies in such a progression. All progressions here are **exact integer** progressions. We have not replaced the actually assigned native prime by a freely sampled prime.

The one-direction input is [Flatseafly, Rev13, §5, (5)–(7)](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md) and the sparse cubic moment proof of [Hughes–Wooley, §4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf). The [previous independent check](original-fresh-prime-progression-test-on-true-octets.md) includes the singular prime-power roots and uniformity in induced cubic coefficients. We use (i) arbitrary moving exact primitive diameter \(D\) costs \(L n^4(1+D)^{1/3}\); (ii) for a subset of \(m_0\) roots in **one output residue** modulo \(|s|\) and one real output interval of length \(O(|s|K)\), its cubic exponential sum has \(L^8(\mathbb T)\) norm at most \(L(1+K)^{1/24}m_0^{1/2}\). In (ii) split into \(L\) true raw progressions with length \(O(1+K^{1/3})\) and use the cited sparse moment. These two rank-one estimates, unlike (1), are not claimed as new.

### 1. A discrete family of enlarged containers

Zero generators reduce to (i). Change signs/translates to take \(s>0\). If there is a nonzero integer kernel relation \(as+bt=0\) with \(|a|\le100K,|b|\le100B\), then for \(g=\gcd(s,t)\) we have \(|s/g|\le100B, |t/g|\le100K\). All outputs have common residue modulo \(g\) and span \(O(gKB)\); hence their primitive output diameter is \(O(KB)\), already paid by (i). Otherwise the initial box is strongly proper. If its eight index points \((i,j)\) are collinear, a primitive lattice direction on that line shows they occupy a single output progression with index width \(O(K)\); this too is paid once globally by (i). Singletons are harmless. On a noncollinear octet, choosing any noncollinear index triple and solving the two integer score-difference equations by minors shows \(s,t,u\) have polynomial height. This justifies using the uniform arithmetic estimates even though no height assumption was made on the original witnesses.

Let \(\Delta=\lceil K/B\rceil\). Keep \(t\bmod s\) but round its integer quotient down to a multiple of \(\Delta\), obtaining \(\widehat t\). Thus \(t-\widehat t=s\,\eta,\ 0\le\eta<\Delta\). For each \((s,\widehat t)\) take a fixed maximal pairwise disjoint collection of integer translates \(\lambda+\Pi\), where
\[
       \Pi=s[-K,K]_{\mathbb Z}+\widehat t[-B,B]_{\mathbb Z}.
\]
For example greedily take translates in a fixed enumeration of \(\mathbb Z\). The initial translate \(u+\Pi\) intersects one such translate, so \(u-\lambda\in2\Pi\). After the shear \(i\mapsto i+\eta j\), the whole initial box is contained in **one** enlarged container
\[
               \lambda+s[-5K,5K]_{\mathbb Z}
                          +\widehat t[-3B,3B]_{\mathbb Z}
                \ \subseteq\ \lambda+5\Pi.
\]
Translations and the integral shear preserve noncollinearity. Use eligible pairs obtained from at least one preceding strong proper fit. On any such enlarged container the index map is injective, and **any actual scalar octet in it has both coordinate sums balanced**: a signed equality gives \(s(\sum\epsilon i'-\eta\sum\epsilon j)+t\sum\epsilon j=0\). These coefficients are bounded by \(88K,24B\), respectively, since \(\eta<K/B\) (the looser \(\eta\le2K/B\) suffices). The original strong properness applies even if those new points did not come from its initial octet. In particular \(|\Pi|=(2K+1)(2B+1)\). For a given pair \((s,\widehat t)\) and a given integer output \(z\), **only \(O(1)\) of the net's enlarged containers contain \(z\)**: their disjoint \(\lambda+\Pi\)'s all lie in \(z+6\Pi\), whose size is \(O(KB)\). No absolute short-index origin has to be guessed. The arbitrary choice of a net never sees the octets.

### 2. A true noncollinear triple is charged only \(L(1+B)^2\) times

Fix three ordered physical roots with scores \(z_1,z_2,z_3\). Reorder in \(O(1)\) ways by their short indices and let the two offsets from the smallest short index be \(v,r\), with \(0\le v\le r\le 6B,\ r\ge1\). Noncollinearity says the integer
\[
                    r(z_2-z_1)-v(z_3-z_1)
\]
is \(s\) times a nonzero index determinant; it has only \(L\) possible positive divisors \(s\). For each, the two difference congruences on \(\widehat t\bmod s\) together have at most \(\gcd(s,v,r)\le\gcd(v,r)\) solutions (their joint kernel in the cyclic group has that cardinality). The two extreme scores also confine \(\widehat t\) to an ordinary interval of length \(O(sK/r)\). In each residue class it is rounded in steps \(s\Delta\), so there are \(O(1+B/r)\) possibilities. Sum over the offsets:
\[
 \sum_{r=1}^{6B}(1+B/r)\sum_{v=0}^r\gcd(v,r)
        \ll \sum_{r=1}^{6B}(1+B/r)\,r\tau(r) \ll L(1+B)^2.
\]
The allowed common offset is recovered within \(O(1)\) net containers for the resulting pair by §1. This proves the stated multiplicity for **physical triples** without enumerating whole progressions, or paying a further \(B\) for the arbitrary index origin. The two-congruence improvement was independently identified by the true-score transfer audit.

### 3. Two outside slots pay the number of real noncollinear triples

In a fixed enlarged container let \(m\) be its actual number of raw roots; choose an affine line of maximum raw-root mass in its index plane and write \(r_0\) for the number outside that line. Only containers witnessing a noncollinear octet need be considered. There are \(\gg m^2r_0\) ordered noncollinear raw triples: each pair of different index points has at least \(r_0\) thirds off its line. An output has at most three true roots, so \(m(m-3)\) ordered starting pairs suffice for \(m\ge4\). For \(m=3\) a noncollinear triple gives the same assertion up to an absolute constant. A noncollinear balanced octet must have **at least two** roots off the most populated line: apply an affine functional vanishing on that line to its already verified two-coordinate balance. Seven points on the line force the eighth there.

For a short index \(j\) the outputs lie in one residue modulo \(s\) and one interval of length \(10sK\). Denote its true raw count by \(m_j\), and that of its off-line part by \(r_j\). For a choice of two outside slots (there are at most 28), split the eight root sums by their \(j\)'s and keep \(\sum\epsilon j=0\). Hölder on the original scalar Fourier variable and (ii) give per index choice
\[
             L(1+K)^{1/3}\ \prod_{\text{six}} \sqrt{m_{j}}\,
                                      \prod_{\text{two}} \sqrt{r_{j}} .
\]
Sum under the signed one-dimensional index balance. Equivalently convolve the eight nonnegative sequences at zero, reflecting the negative slots. The two outside sequences have \(\ell^2\)-norm \(\sqrt{r_0}\) each; each other sequence has \(\ell^1\)-norm at most \(\sqrt{(6B+1)m}\). Young or Cauchy gives at most \(L(1+K)^{1/3}(1+B)^3m^3r_0\). This is linear in the off-line mass even when the container is almost collinear; dropping the true index balance or using only one outside slot would not give this bound.

Finally \(m^3r_0\) is at most \(O(n)\) times the actual noncollinear triple count in this container. Across all eligible net containers, §2 bounds those triples including multiplicity by \(L(1+B)^2n^3\). This proves (1), with the improper and collinear contributions already paid globally. No counting of all possible early rows or prime names is hidden in this last step.

[Exact regression](../experiments/check_true_rank_two_output_containers.js): 46 genuinely disjoint cubic collision octets from translated equal-sums-of-two-squares data, using \(f(x)=x^3+x\); all 2,576 noncollinear true triple divisors and rounded slope certificates, 1,288 line cuts, and 46 improper primitive widths checked. This validates the integer signs and container formulas, not an asymptotic coverage claim. The decisive unsolved issue is still to force such priced structure or separately bound the high-complexity records on the original bank.
