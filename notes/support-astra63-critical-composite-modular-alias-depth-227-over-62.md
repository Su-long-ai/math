# Genuinely super-fifth composite modular aliases up to depth \(227/62\) at raw height \(p^2\)

**Proved for pure cubes.** For every fixed \(\kappa<227/62=3.66129\ldots\) sufficiently close to \(227/62\), put \(\delta=4-\kappa\). There are arbitrarily large primes \(p\equiv2\bmod3\), a second prime \(\ell\equiv2\bmod3\) with \(\ell\asymp p^{1-\delta}\), a composite modulus \(q=p^3\ell\asymp p^\kappa\), and an ordinary set \(A\subset(p^2/2,p^2]\cap\mathbb Z\) of \(|A|\asymp p\) actual roots with distinct nonzero residues modulo \(p\), all units modulo \(q\), such that
\[
              D_8^{\rm proper}(q)\gg p^{5+c_\kappa},
                 \qquad  T_8(A)\ll p^{5-c'_\kappa},
\]
for positive constants depending on \(\kappa\). Here the former count has eight mutually distinct physical roots and a genuine cubic equality only modulo \(q\); the latter is the full ordinary integer moment. This is an asymptotic obstruction to replacing the true count by a deep **composite** completion at critical height. It is not a \(p^4\) superscale counterexample, not an exact counterexample to the main theorem, and not a claim about all moduli. The related [\(p^4\) critical modular fifth endpoint](support-astra63-fourth-digit-fifth-scale-physical-aliases.md) and [tall physical \(p^4\) asymptotic separation](support-astra63-fourth-digit-asymptotic-modular-exact-separation.md) have different ranges.

## 1. The single common score arc and the good raw fibres

Choose \(p,\ell\) as in the statement (dyadic primes in the fixed residue class follow from the prime number theorem in arithmetic progressions). Write \(\gamma_* =21/62\), choose \(\gamma\) just above this with \(\gamma<\delta\), and let \(s=1-\gamma\), \(W=\lfloor q p^{-s}\rfloor\). Choose independently a uniform unit \(c\bmod q\) and a uniform offset \(b\bmod q\). An actual root \(x\) which is a unit modulo \(q\) is marked if \(cx^3+b\bmod q\) lies in \([0,W)\).

Any prescribed root has mark probability \(\asymp p^{-s}\). A pair of distinct physical roots has joint mark probability \(O(p^{-2s})\). To check this, \(\gcd(q,x^3-y^3)\) divides \(p\ell\): if \(p\mid x-y\), then \(x-y\) has valuation exactly one by the raw height and the pure cubic difference has the same valuation since the roots are units and \(p\ne3\); if \(p\nmid x-y\), the inert cube bijection mod \(p\) excludes divisibility. The factor \(\ell\) can only occur to exponent one in \(q\). For \(g=\gcd(q,x^3-y^3)\), rotating by \(c\) makes the score difference uniform on its gcd layer, which has \(\varphi(q/g)\asymp q/g\) elements. There are \(O(W/g+1)\) possible layer elements within circular distance \(<W\) of zero, and \(W/g\gg1\); the independent simultaneous offset must also lie in an arc of length at most \(W\). This proves the pair estimate, including pairs in the same raw residue mod \(p\).

Each nonzero raw residue modulo \(p\) has \(\asymp p\) legal true lifts in \((p^2/2,p^2]\). Its marked count has mean \(\asymp p^\gamma\) and second moment \(O(p^{2\gamma})\). Thus with constant probability over the common angle and offset, \(\gg p\) raw residue classes each have \(\gg p^\gamma\) marked actual lifts. On this positive-probability event choose a fixed positive fraction number of eligible classes and then independently one uniform marked lift per chosen class. Otherwise output the empty set. A conditioned selected proper octet must have pairwise distinct true raw residues mod \(p\) and all marks; then its conditional probability of inclusion is \(O(p^{-8\gamma})\).

Every nonempty outcome's rotated modular four-sumset has size at most \(4W\). Hence its full modular moment is \(\gg p^8/W\asymp p^{5+\delta-\gamma}\). The ordinary normalized-Haar estimate for repetitions is valid on this cyclic group as well: at most \(28|A|D_6\le28|A|D_8^{3/4}\) original words repeat a raw root. This is negligible. For the ordinary exact count, the same argument gives \(T_8\ll |A|^4+T_8^{\rm proper}\). It remains to give a strict upper on the latter.

## 2. Short native slopes and what can be read before the remaining targets

Fix any exact integer proper octet with all raw residues mod \(p\) distinct. If all eight roots have a common raw residue modulo \(\ell\), these exact octets total \(O(\ell(p^2/\ell)^{6+o(1)})\). Indeed within any such class the ordinary binary cube score multiplicities are bounded by the divisor bound, and the fourth-moment times the fourth power of the alphabet size bounds the eighth. Spending the pair mark bound and the independent-selection factor gives \(p^{5+5\delta-6\gamma+o(1)}\), already strictly below five in the range at hand. Otherwise one can place two actual roots from different \(\ell\) classes in the anchor slots. Their exact score difference \(d\) is a unit mod \(q\). Given any additional root, put \(t=(x_j^3-x_1^3)/d\bmod q\). On all-mark events every scaled gap \(c(x_j^3-x_1^3)\) has a least signed residue of size \(O(W)\); the fraction of possible offsets is at most \(O(p^{-s})\). The variable \(r=cd\bmod q\) is a uniform unit.

Use the two-dimensional \(L_t=\{(r,z):z\equiv tr\bmod q\}\), exactly as in the [prime fourth-digit note](support-astra63-fourth-digit-asymptotic-modular-exact-separation.md). Set \(R=p^{s-\varepsilon}\) with a small fixed \(\varepsilon>\delta-\gamma\), so \(R=o(\ell)\), and call a triple good when the shortest nonzero vector has norm at least \(R\). A good triple allows at most \(O(W^2/q+W/R+1)\ll p^{\kappa-2s+\varepsilon}\) unit values of \(r\), giving joint hit probability \(O(p^{-3s+\varepsilon})\). If not good, \(t\) is represented by a fraction of numerator and denominator of absolute size \(O(R)\). The denominator is nonzero; since its size is \(o(\ell)\) and \(o(p)\), it is a unit (where a weaker denominator occurs in later menus, a nonzero coefficient of size \(o(p)\) still determines the ratio modulo \(p^3\)). The true cube is injective on the units modulo \(p^3\), which uniquely names the actual root in \([1,p^2]\).

If there is **no good triple with a legal unit anchor pair** anywhere in the octet, all its \(\ell\) residues are distinct, after removing the all-one-class case above. Indeed if \(x_1,x_j\) share an \(\ell\) residue and \(x_2\) lies outside, then anchor \(x_1,x_2\) and target \(x_j\) give \(\ell\mid t\). A short \((r,z)\) must have \(z\equiv0\bmod\ell\), hence \(z=0\); because \(t\) is a unit modulo \(p^3\) it must also have \(r=0\), a contradiction. Thus with any fixed anchor pair, all six remaining \(t_j\) give genuine reduced rational representatives of height \(O(R)\), and their pairwise quotients do also (use an alternate legal anchor pair). These are genuine rational quotient identities: after multiplying denominators the possible discrepancy has absolute size \(O(R^3)<q\), so congruence implies equality.

Choose the maximum reduced height \(H\) of those six ratios and a maximal-height pivot \(a/d_0\), with a dyadic factor absorbed. For another ratio \(u/v\), write \(g_1=\gcd(u,a)\) and \(g_2=\gcd(v,d_0)\). As both fractions are reduced, \(\gcd(u d_0,va)=g_1g_2\). The bounds on the height of their quotient give at most \(O(R^2/H)\) possibilities for \(u,v\) at each fixed pair of divisor values: after division by \(g_1,g_2\), combine the old numerator bound with the new denominator bound, or vice versa depending on whether \(|a|\) or \(d_0\) is larger. The old height bound alone gives \(O(H^2)\). Enumerating the pivot is \(O(H^2)\); the next three targets cost \(\min(H^2,R^2/H)^3p^{o(1)}\). Their product is at most \(R^{16/3+o(1)}\), splitting at \(H=R^{2/3}\). Then the final two actual roots are controlled by the ordinary binary cube divisor bound (nonzero signed score on a proper positive octet). Thus this all-bad-triples class contributes at most
\[
       p^{22/3-(34/3)\gamma-(16/3)\varepsilon+o(1)}
\]
to the expected selected exact proper moment after paying the pair mark and independent-selection factors.

## 3. Four- and five-slot classifiers

Now choose one actual **good triple**, so \(t\) is known. Given a candidate fourth ratio \(u\), the rank-three lattice \(L_{t,u}\) has determinant \(q^2\), and all its bivector coordinates are divisible by \(q\). A strong fourth read has:
1. at most \(O(p^{\kappa-3s+\eta})\) unit \(r\) points in the width-\(O(W)\) box;
2. no unit \(r\) vector of norm \(<p^\alpha\);
3. no nonzero integer affine normal \(d=(d_0,d_1,d_2)\) of height at most \(C_0 p^{\kappa-2s-\omega}\) with \(d_0+d_1t+d_2u=0\bmod q\), for a suitably large constant \(C_0\).

The number of fourth ratios failing at least one gate is at most
\[
 K_4 \ll p^{\max(3s-2\eta+\varepsilon,\ 2\alpha-s+\varepsilon,\ 
                        3(\kappa-2s-\omega))+o(1)}.\tag{1}
\]
For the first gate, the same rank-two/rank-one argument as in the [prime note, §2](support-astra63-fourth-digit-asymptotic-modular-exact-separation.md#2-actual-short-phase-constraints-and-early-integer-menus) applies. The rank-two normal has height \(O(p^{s-\eta})\); its last coefficient cannot vanish, by \(\eta>\varepsilon\) and the good seed. In rank one the primitive unit generator has height \(O(p^{2s-\eta})\); projection onto the good two-dimensional lattice gives \(O(p^{s-\eta+\varepsilon})\) projections, then read its last coordinate. For the second gate project the radius-\(p^\alpha\) unit generator onto \(L_t\) and read the last coordinate. For the third gate, a relation with last coefficient zero violates the good seed because \(\omega>\kappa-3s+\varepsilon\). Its nonzero last coefficient has size \(o(p)\), hence determines the ratio at least modulo \(p^3\).

If no fourth read is strong for the chosen good triple, read any three of the remaining five roots from (1), use the exact last-two divisor bound, and pay the good triple's angular probability. Writing \(k_4=\log_p\) of the leading menu bound (1), this class contributes at most
\[
                          p^{3-5\gamma+\varepsilon+3k_4+o(1)}.           \tag{2}
\]

When one strong fourth read is given, an additional fifth ratio \(v\) yields a rank-four progression lattice \(L_{t,u,v}\) of determinant \(q^3\). Call it good if it has \(O(p^\omega)\) short unit-coordinate points. Its five-root hit probability is \(O(p^{-\kappa-s+\omega})\). **Otherwise \(v\) lies in a source-side menu of size \(O(p^{2(\kappa-s-\omega)-\alpha})\).** Precisely, every order-\(m\) exterior product of vectors of \(L_{t,u,v}\) is divisible coordinate-wise by \(q^{m-1}\), by writing each as \(r(1,t,u,v)+q\,z\). If the full span of the short vectors has rank \(m=3,4\), the point count is \(O(W^m/q^{m-1})\), less than \(p^\omega\). The count follows by tiling with Voronoi cells of the primitive subspace lattice, whose covering radius is \(O(W)\) because there are \(m\) independent short vectors. If the span is rank two, its primitive covolume is \(O(W^2/p^\omega)\). When its projection onto the first three coordinates has rank two, the projected basis wedge divided by \(q\) gives a primitive affine normal for \((1,t,u)\) of height \(O(p^{\kappa-2s-\omega})\) using the presence of a unit \(r\), forbidden by gate 3. When that projection has rank one, a basis chosen over the primitive generator of the projection has a second vector on the last axis of length at least \(q\). The projected generator has unit \(r\) (because some projected point does) and norm at least \(p^\alpha\). The original covolume is then at least \(q p^\alpha\), also impossible because \(\alpha+\omega>\kappa-2s\).

Thus the bad fifth lattice's short span is a line with primitive unit-coordinate generator of height \(O(p^{\kappa-s-\omega})\). In the seed three-dimensional lattice, all possible projections at that height span at most one line: two independent vectors would have a nonzero bivector divisible by \(q\), impossible because \(p^{2(\kappa-s-\omega)}=o(q)\). Presence of a unit along this line and gate 2 give at most \(O(p^{\kappa-s-\omega-\alpha})\) permissible projected unit vectors (these exponents are positive in the chosen parameter range). The last coordinate gives the further factor \(O(p^{\kappa-s-\omega})\), and division by the unit \(r\) names \(v\). This proves the menu.

If some fifth read is good, use the whole-box exact Hua bound \(O(p^{10+o(1)})\) and five marks. The contribution is \(O(p^{9-7\gamma-\kappa+\omega+o(1)})\). Otherwise choose two of the remaining four roots from the bad-fifth menu, use the exact last-two divisor bound, and use the strong fourth read's angular probability \(O(p^{-4s+\eta})\). It contributes \(O(p^{4\kappa+\eta-4\omega-2\alpha+o(1)})\).

## 4. Explicit parameter check

For \(\delta>\gamma_*\) close enough, choose \(\gamma=(\delta+\gamma_*)/2\), \(g=\gamma-\gamma_*>0\), \(\varepsilon=2g\), \(\tau=g\), and
\[
 \eta=(7-14\gamma+4\varepsilon)/6+\tau,\qquad
 \alpha=(5+2\gamma-4\varepsilon)/6-\tau,\qquad
 \omega=\kappa+7\gamma-4-\tau .
\]
At the limiting point \(\delta=\gamma=\gamma_*\), the values are \(s=41/62\), \(\eta=35/93\), \(\alpha=88/93\), \(\omega=63/31\). All strict geometric inequalities used above hold by these limiting values or by \(\varepsilon>\delta-\gamma\) (in particular \(\eta>\varepsilon\), \(\omega>\kappa-3s+\varepsilon\), \(\alpha+\omega>\kappa-2s\), \(0<\kappa-s-\omega-\alpha\), and the putative small normal heights are \(o(p)\)). The affine menu exponent in (1) is strictly smaller than both other terms in the limit. The two other menu exponents make (2) strictly smaller than five by the \(\tau\)-slack, the good fifth exponent is \(5-\tau\), and the bad fifth exponent is
\[
             31/2-31\gamma+2\varepsilon+7\tau=5-20g .
\]
The all-bad-triples and common-\(\ell\) classes already have strict margins in the limit. Thus the unconditional expected selected proper exact moment is \(O(p^{5-c})\) with some \(c>0\). Conditioning on the positive-probability selection event costs only a constant and supplies an outcome with this proper exact upper; the repeated-slot inequality from §1 converts it into the same strict bound for the full exact moment. Every such outcome has proper modular \(\gg p^{5+\delta-\gamma}\).
