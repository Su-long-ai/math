# Two freely moving output directions: a genuine fifth-power range for positive integer octets

The unrestricted scalar cubic eighth moment remains **OPEN**. Write \(n=|A|\), \(A\subset[-M,M]\cap\mathbb Z\), \(f\) a fixed integral cubic, \(L=M^{o(1)}\). Count original ordered integer records \(\sum_{i=1}^4 f(x_i)=\sum_{i=5}^8 f(x_i)\). For integers \(1\le B\le K\le M^{O(1)}\), retain a record if **its own eight outputs** belong to
\[
             u+s[0,K]_{\mathbb Z}+t[0,B]_{\mathbb Z}.
\]
The translate and **both integer generators** \(u,s,t\) can be chosen after seeing the entire record, separately for each; there is no externally given menu. Then its total count (or positive weight bounded by one per ordered record) is
\[
                \boxed{\quad L\,n^4(1+K)^{1/3}(1+B)^7. \quad}       \tag{1}
\]
In particular the moving long-thin rank-two branch is within the fifth-power budget whenever \(K^{1/3}B^7\le n^{1+o(1)}\). For subpower short side this allows long side as large as \(n^{3+o(1)}\). We do not prove every octet, or a positive fraction of any hypothetical excess, lies in such a progression. All progressions here are **exact integer** progressions. We have not replaced the actually assigned native prime by a freely sampled prime.

The one-direction input is [Flatseafly, Rev13, §5, (5)–(7)](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md) and the sparse cubic moment proof of [Hughes–Wooley, §4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf). The [previous independent check](original-fresh-prime-progression-test-on-true-octets.md) includes the singular prime-power roots and uniformity in induced cubic coefficients. We use (i) arbitrary moving exact primitive diameter \(D\) costs \(L n^4(1+D)^{1/3}\); (ii) for a subset of \(m_0\) roots in **one output residue** modulo \(|s|\) and one real output interval of length \(O(|s|K)\), its cubic exponential sum has \(L^8(\mathbb T)\) norm at most \(L(1+K)^{1/24}m_0^{1/2}\). In (ii) split into \(L\) true raw progressions with length \(O(1+K^{1/3})\) and use the cited sparse moment. These two rank-one estimates, unlike (1), are not claimed as new.

### 1. A discrete family of enlarged containers

Zero generators reduce to (i). Change signs/translates to take \(s>0\). If there is a nonzero integer kernel relation \(as+bt=0\) with \(|a|\le100K,|b|\le100B\), then for \(g=\gcd(s,t)\) we have \(|s/g|\le100B, |t/g|\le100K\). All outputs have common residue modulo \(g\) and span \(O(gKB)\); hence their primitive output diameter is \(O(KB)\), already paid by (i). Otherwise the initial box is strongly proper. If its eight index points \((i,j)\) are collinear, a primitive lattice direction on that line shows they occupy a single output progression with index width \(O(K)\); this too is paid once globally by (i). Singletons are harmless. On a noncollinear octet, choosing any noncollinear index triple and solving the two integer score-difference equations by minors shows \(s,t,u\) have polynomial height. This justifies using the uniform arithmetic estimates even though no height assumption was made on the original witnesses.

Let \(\Delta=\lceil K/B\rceil\). Keep \(t\bmod s\) but round its integer quotient down to a multiple of \(\Delta\), obtaining \(\widehat t\); keep \(u\bmod s\) but round its quotient down to a multiple of \(K\), obtaining \(\widehat u\). Thus \(t-\widehat t=s\,\eta,\ 0\le\eta<\Delta\), and \(u-\widehat u=s\,a,\ 0\le a<K\). Use the discrete enlarged container
\[
       z=\widehat u+s i'+\widehat t j,\qquad |i'|\le4K,\quad 0\le j\le B.
\]
It contains the whole original box by \(i'=i+a+\eta j\); this preserves noncollinearity. Only use enlarged containers actually obtained from the preceding strongly proper category. The map from enlarged indices to integer outputs is injective there. More strongly, **any actual scalar octet in that enlarged container has both coordinate sums balanced**. A signed sum yields \(s(\sum\epsilon i'-\eta\sum\epsilon j)+t\sum\epsilon j=0\); its coefficients have size \(\le 48K,8B\), so must vanish. We do not assert these properties for unrelated enlarged boxes with accidental small kernels.

### 2. A true noncollinear triple is charged only \(L(1+B)^4\) times

Fix three ordered physical roots with scores \(z_1,z_2,z_3\). For every eligible enlarged container in which their index points are noncollinear, guess the three short indices \(j_\nu\) in \(O((1+B)^3)\) ways. The nonzero integer
\[
 (j_3-j_1)(z_2-z_1)-(j_2-j_1)(z_3-z_1)
\]
is \(s\) times the actual nonzero index determinant, giving only \(L\) possible \(s\)'s. Use an extreme pair among the three \(j\)'s, at distance \(r\in[1,B]\). Its two scores give a congruence on \(\widehat t\bmod s\) with at most \(\gcd(r,s)\le r\) solutions, and an ordinary interval of length \(O(sK/r)\) for \(\widehat t\). In each residue class this parameter is rounded in steps \(s\Delta\), so there are \(O(1+B/r)\) choices. The product is \(O(B)\), not a factor depending on \(K\). From one point \(\widehat u\bmod s\) is now fixed and its real interval has length \(O(sK)\); rounding with step \(sK\) gives \(O(1)\) choices. We need not distinguish different initial boxes leading to the same rounded container. This proves the claimed multiplicity without ever enumerating its generators in an ambient height interval.

### 3. Two outside slots pay the number of real noncollinear triples

In a fixed enlarged container let \(m\) be its actual number of raw roots; choose an affine line of maximum raw-root mass in its index plane and write \(r_0\) for the number outside that line. Only containers witnessing a noncollinear octet need be considered. There are \(\gg m^2r_0\) ordered noncollinear raw triples: each pair of different index points has at least \(r_0\) thirds off its line. An output has at most three true roots, so \(m(m-3)\) ordered starting pairs suffice for \(m\ge4\). For \(m=3\) a noncollinear triple gives the same assertion up to an absolute constant. A noncollinear balanced octet must have **at least two** roots off the most populated line: apply an affine functional vanishing on that line to its already verified two-coordinate balance. Seven points on the line force the eighth there.

For a short index \(j\) the outputs lie in one residue modulo \(s\) and one interval of length \(8sK\). Denote its true raw count by \(m_j\), and that of its off-line part by \(r_j\). For a choice of two outside slots (there are at most 28), split the eight root sums by their \(j\)'s and keep \(\sum\epsilon j=0\). Hölder on the original scalar Fourier variable and (ii) give per index choice
\[
             L(1+K)^{1/3}\ \prod_{\text{six}} \sqrt{m_{j}}\,
                                      \prod_{\text{two}} \sqrt{r_{j}} .
\]
Sum under the signed one-dimensional index balance. Equivalently convolve the eight nonnegative sequences at zero, reflecting the negative slots. The two outside sequences have \(\ell^2\)-norm \(\sqrt{r_0}\) each; each other sequence has \(\ell^1\)-norm at most \(\sqrt{(B+1)m}\). Young or Cauchy gives at most \(L(1+K)^{1/3}(1+B)^3m^3r_0\). This is linear in the off-line mass even when the container is almost collinear; dropping the true index balance or using only one outside slot would not give this bound.

Finally \(m^3r_0\) is at most \(O(n)\) times the actual noncollinear triple count in this container. Across all eligible rounded containers, §2 bounds those triples including multiplicity by \(L(1+B)^4n^3\). This proves (1), with the improper and collinear contributions already paid globally. No counting of all possible early rows or prime names is hidden in this last step.

[Exact regression](../experiments/check_true_rank_two_output_containers.js): 46 genuinely disjoint cubic collision octets from translated equal-sums-of-two-squares data, using \(f(x)=x^3+x\); all 2,576 noncollinear true triple divisors and rounded slope certificates, 1,288 line cuts, and 46 improper primitive widths checked. This validates the integer signs and container formulas, not an asymptotic coverage claim. The decisive unsolved issue is still to force such priced structure or separately bound the high-complexity records on the original bank.
