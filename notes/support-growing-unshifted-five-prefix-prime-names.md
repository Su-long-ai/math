# A fixed true five-root prefix can have linearly many genuine unshifted pole names

**Scope.** This is a growing *local* counterexample to a deterministic early few-prime-menu conclusion from the geometry of the live unshifted q-pole alone. It is not a counterexample to the arbitrary-set scalar eighth moment, which remains OPEN. It operates at polynomial raw height \(M\ll n^{3+3\gamma}\), not a claimed critical-height \(M\ll n^2\) result. It complements [the weighted lower and conditional q-name entropy](https://github.com/Su-long-ai/math/blob/f9011e5270cc43d79e94f8c69c76388bb5a9cef8/notes/support-native-two-face-complementary-psd.md#5-the-original-unshifted-superlinear-q-is-not-an-inexpensive-name), which uses an actual energy-excess hypothesis while this construction does not.

For each fixed \(\gamma>0\) and arbitrarily large \(n\), there is a single actual set \(A\subset[1,M]\) of size \(\asymp n\), one fixed true prefix consisting of a full source row and one target endpoint, and \(\gg n\) distinct primes \(q\asymp n^{1+\gamma}\) for which there is a genuine completion on that same prefix. All four original target roots and all four original source roots of each completion are pairwise distinct, their true level is the same literal nonzero integer, and their roots survive the usual actual q-dependent raw and signed-score injection mask defined on the **whole** set \(A\). Every measured q is a true pole of the original unshifted \(R\Phi\) on the same corresponding face, with the reduced denominator of \(R\) a q-unit. There are also \(\gg n\) distinct actual target rows among these names.

## 1. One fixed original prefix and one elementary cubic family

Use \(f(x)=x^3\), original ordered level \(t(E)=f(x)-f(y)-f(u)+f(v)\), and fix
\[
                  E=(23,42,62,67),\qquad X=8,\qquad t(E)=514.
\]
Take the actual target row
\[
           F(z)=(X,Y,U,V)=(8,\ 6z^2,\ 6z^3-1,\ 6z^3+1)
\]
for positive integral \(z\). Direct expansion gives
\[
      V^3-U^3=216z^6+2=Y^3+2,\qquad t(F(z))=8^3+2=514.
\]
This is the signed form of the 1908 cubic identity recorded in §2 of [Beck–Pine–Tarrant–Yarbrough Jensen](https://www.ams.org/journals/mcom/2007-76-259/S0025-5718-07-01947-3/S0025-5718-07-01947-3.pdf#page=2); all identities used here follow by the displayed expansion. It differs from [Mahler's original degree-four identity](https://carmamaths.org/resources/mahler/docs/040.pdf), which could also be used with a weaker height exponent. For \(z\) sufficiently large all eight actual roots are positive and pairwise distinct.

On the literal upper corresponding face \((x,y;X,Y)=(23,42;8,Y)\), let \(a=X-x=-15,b=Y-y\), \(Q(v,w)=v^2+vw+w^2\), and use the original [unshifted complementary denominator](support-fresh-dual-denominator-and-second-jets.md):
\[
 \begin{split}
 D&=(X-x)Q(y,Y)-(Y-y)Q(x,X)\\
  &=-15Y^2-1407Y+6174=-3(5Y-21)(Y+98)\\
  &=-18(10z^2-7)(3z^2+49),\\
 N&=(x-y)Q(X,Y)-(X-Y)Q(x,y)=-19Y^2+3107Y-27288 .
 \end{split}
\]
At \(Y=21/5\), \(25 N=-364344\ne0\). The exact \(D\) is nonzero on integral \(z\). Any sufficiently large \(q\equiv-1\bmod840\) is cube-inert and has \(70\) as a quadratic residue: \((2/q)=1\) at \(q\equiv7\bmod8\), \((5/q)=1\) at \(q\equiv-1\bmod5\), and \((7/q)=-(q/7)=1\) at \(q\equiv-1\bmod7,\ q\equiv3\bmod4\). Hence one may choose an actual integer root \(z(q)\in[1,q-1]\) of \(10z^2-7\bmod q\). Then \(Y\equiv21/5\bmod q\), both raw gaps and \(N\) are q-units outside a fixed finite list of primes, and the two \(Q\) factors are units (the Eisenstein quadratic is anisotropic at these inert primes). Thus the very same old \(R=D/(ab)\), \(R\Phi=Q(x,X)Q(y,Y)N^2/D\) satisfies
\[
                 v_q(\operatorname{den}(R\Phi))=v_q(D)>0,\qquad
                 q\nmid\operatorname{den}(R).
\]
There is no artificial shift, calibration-dependent factor, or synthetic field sample here.

The own eight roots have, outside a **fixed** exceptional list, no forbidden raw or signed-score alias at their measured q. To see this before any sampling of different q's, \(\Gamma(Z)=10Z^2-7\) is irreducible over \(\mathbb Q\). At its positive real root \(\rho=\sqrt{7/10}\in(0.83,0.84)\), the three endpoint polynomials have distinct positive values:
\[
             Y=4.2,\qquad 6\rho^3-1\in(2.48,2.53),
                         \qquad 6\rho^3+1\in(4.48,4.53),
\]
all different from \(8,23,42,62,67\). Each endpoint, difference, and sum polynomial on this eight-root list is therefore nonzero at this root, so shares no factor with \(\Gamma\). Their nonzero polynomial resultants exclude finitely many primes. Raw injection on signed residue classes at the remaining inert q's also gives signed cube injectivity, since cubing is bijective and odd.

## 2. Simultaneous whole-palette masks on many actual names

Put \(Q=n^{1+\gamma}\) and choose from \(\mathcal Q=[Q,2Q]\cap\{q\text{ prime}:q\equiv-1\bmod840\}\), deleting the fixed finite exceptions. The fixed-progression prime number theorem gives \(|\mathcal Q|\asymp Q/\log Q\), larger than \(n\) for large \(n\). For each available prime choose \(z(q)\) as above, for example the smaller of the two nonzero residues. For any fixed integer \(z\le2Q\), at most \(O(1)\) of these primes have \(z(q)=z\), since the nonzero integer \(10z^2-7=O(Q^2)\) has only boundedly many prime factors at scale \(Q\). At any one measuring \(q_i\in\mathcal Q\), each residue can come from only \(O(1)\) integers \(z\le2Q\). These two facts give a genuinely uniform-in-the-protected-record estimate: conditional on \(q_i\), if a foreign \(q_j\) is uniform in \(\mathcal Q\setminus\{q_i\}\), each residue of \(z(q_j)\bmod q_i\) has probability \(O(1/|\mathcal Q|)\).

Now choose \(n\) distinct primes uniformly without replacement. For each own prime \(q_i\), protect the eight actual roots of \(E,F(z(q_i))\) and test its complete palette
\[
   A=\{23,42,62,67,8\}\cup
       \bigcup_{j=1}^n\{6z(q_j)^2,6z(q_j)^3-1,6z(q_j)^3+1\}.
\]
Every unwanted signed raw alias of a foreign variable root with one of the protected roots imposes a nonzero degree-at-most-three polynomial in the foreign \(z(q_j)\bmod q_i\); its leading coefficient is a unit. The conditional bound just proved, a union bound over at most \(O(n)\) tests, and cube-inertness give probability \(O(n\log Q/Q)=o(1)\) that this own record is deleted by the actual whole-palette raw/signed-score injection screen at \(q_i\). Overcounting physically equal foreign roots as aliases is harmless for the upper probability bound. Within the protected record the screen was already verified arithmetically in §1. Source constants shared between records are single actual roots in \(A\), not separate copies.

Thus there is a choice with \((1-o(1))n\) genuine live names, all on the same fixed prefix. A factor \(q\mid10z^2-7\) has bounded multiplicity among the chosen dyadic primes for the same \(z\), so there are also \(\gg n\) distinct actual \(Y\)'s and target rows. The true resulting set has size \(\asymp n\) and height \(M\ll Q^3\). The upper bound of \(O(n)\) possible names on this specific type of fixed prefix is already trivial for \(D\ne0\) (at most \(n\) possible \(Y\)'s and \(O(1)\) genuine prime divisors per nonzero \(D(Y)\) at this scale); the family attains that order.

The same construction has the standard private D8 exclusions for all sufficiently large \(z\), not merely real distinct roots. The equal-score signs are the positive shore \((23,67,Y,U)\) and negative shore \((42,62,8,V)\). For raw pair sums the only potential leading-variable cancellation is \(U+c=V+d\) with fixed roots \(c,d\), which requires \(c-d=2\); none of these constants satisfy it. Pair sums of squares similarly cannot cancel because \(U^2-V^2=-24z^3\), and pair sums of cubes because \(U^3-V^3=-Y^3-2\); \(U^3+Y^3=V^3-2\) is not any \(V^3+d^3\) with positive \(d\). Fixed-constant pair sums between the two shores are different in all three moments by direct check. The complete raw-sum defect is \(Y-24\), nonzero. Finally a triple on either shore containing a growing variable cube, or \(Y^3+U^3=V^3-2\), differs from the corresponding growing cube by a fixed positive integer, too small to reach its next cube for \(z\) large. The constant triple on the negative shore has score \(312928\), strictly between \(67^3\) and \(68^3\). Thus no target-variable shortcut is supplied by violating the peer's usual private exact collision conditions.

**Adjacent published branches.** The fixed prefix \((23,42,62,67,8)\) already has gcd 1 both for its ordinary differences and for its exact pure-cube score differences. Thus the two gcds for each complete octet are also 1. Since \(q\mid10z^2-7\ne0\), its growing raw span is \(\gg q^{3/2}\) and its growing score span is \(\gg q^{9/2}\). These records do not fit inside either of the short normalized span windows \(n\) or \(n^3\) in [Flatseafly's independent fixed D8 release, §5](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/01_D8_Equivalence_and_Integer_Branches.md#5-%E9%9A%8F%E7%A2%B0%E6%92%9E%E5%8F%98%E5%8C%96%E7%9A%84%E7%AD%89%E5%B7%AE%E6%95%B0%E5%88%97%E5%8F%AF%E4%BB%A5%E5%90%88%E8%AE%A1). This only locates this local obstruction outside those particular paid branches; it supplies no reason for an original E8 excess to concentrate on it.

**Exact consequence.** A source rule with a sublinear menu of possible q names for this fixed actual five-root prefix cannot cover a positive fraction of these **genuine unshifted** labels, even if allowed all root palettes and the literal live-face conditions before the unknown root is exposed. Discarding this family from a hypothesized excess by a further geometric or energy test would not contradict the result; the construction itself gives no fixed-power fourth/eighth-moment excess. Nor does the proof give linear names under the extra critical raw-height bound \(M\asymp n^2\).

[Finite regression](../experiments/check_support_growing_unshifted_prefix_names.js): 48 true inert primes in the fixed progression yield 48 distinct actual \(Y\)'s on the same five-prefix in a 149-root palette, all surviving their complete raw/signed-score masks. The code verifies every original score equality, full literal D/N/unit gates, all listed private moment exclusions, and the genuine named-prime quadratic receiver. The growth conclusion comes from §2, not the finite test.

## 3. Fixed old native signature, depth and angular data still leave linearly many new q names

There is also a growing example with the **true same-first-signature old p law before a negative-slot transpose**. It shows that the unchanged first local signature and finitely many old angular digits, even with actual literal unit gates, do not price the late genuine q name locally. Here the old p is the **fixed** prime 11, not a growing old-prime bank.

Use the same variable polynomials \(Y=6z^2,\ U=6z^3-1,\ V=6z^3+1\), now with
\[
              E=(63,29,54,9),\qquad X=41,\qquad t=68923=41^3+2.
\]
The native orientation before the negative-slot transpose is \(F'=(X,U,Y,V)\). If \(z\equiv25\bmod121\), then \(E,F'\) have exactly the same four raw residues \((8,7,10,9)\bmod11\), which are nonzero and distinct up to sign. Each of the four actual same-position gaps has \(11\)-valuation 1. The actual old directed difference \(d=f(63)-f(29)-f(41)+f(U)\) also has valuation 1, and \(11\nmid t\). These are direct integer checks modulo \(11^2\). The designated physically transposed q-face is \((x,y;X,Y)=(63,29;41,Y)\), for which \(a=-22\) and \(b=Y-29\) is an 11-unit. The exact \(D,N,Q(x,X),Q(y,Y)\) are units at 11; their reductions are respectively \(7,10,5,10\). Thus this is a true unbalanced old \(R\) pole with \(\operatorname{ac}_{11}R=8\), and \(\Phi\) has valuation 1 with angular digit 6. The literal horizontal \(H=(g-G)(jk-rs)/((j-r)(k-s))\) in this transposed display is also an 11-unit: the mod-11 representatives \((j,k;r,s)=(1,1;-2,-2)\) have \(g-G=-3\) and \(jk-rs=-3\), so \(H=1\bmod11\). Here \(g=f(x)-f(y)\), \(G=f(X)-f(Y)\), \(j=x-y,k=u-v,r=X-Y,s=U-V\). By using \(z\equiv25\bmod11^{s_0}\) with one fixed \(s_0\ge2\), any prescribed finite precision for these live old values can be kept throughout the family. This does not require all unrelated recut modes to be equal.

The actual q determinant on this face is
\[
       D(Y)=-22Y^2-8871Y+220255,\qquad
       \Gamma_1(z)=D(6z^2)=-792z^4-53226z^2+220255.
\]
Its two quadratic roots in \(Y\) have discriminant \(\Delta=98077081=61\cdot1607821\), not square (the second factor is not divisible by 61). In the variable \(w=z^2\), the roots \(w_1,w_2\) are in \(K=\mathbb Q(\sqrt\Delta)\), with product \(c=-220255/792<0\). Neither \(w_i\) is a square in \(K\), since its field norm is negative, and their product is not square in the real field \(K\) either. Hence \(K(\sqrt{w_1},\sqrt{w_2})\) has degree 4 over \(K\), is the splitting field \(\mathcal L\) of \(\Gamma_1\), and has full dihedral signed-permutation group of order 8 over \(\mathbb Q\). Its three quadratic subfields have squareclasses \(\Delta,c,\Delta c\). None lies in \(\mathbb Q(\zeta_{12})\): \(\Delta\) is positive with even 3-adic valuation, and the two negative classes have odd 5-adic valuation, whereas the relevant quadratic squareclasses are \(3,-1,-3\). Thus the splitting field and that cyclotomic field are disjoint. [Chebotarev, in the formulation of Lagarias–Odlyzko §1, (1.1)](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko-dyslexic.pdf#page=2) gives a fixed positive-density dyadic pool of primes \(q\equiv11\bmod12\) splitting \(\Gamma_1\) completely (the conjugacy class with identity in \(\mathcal L\) and cyclotomic Frobenius 11).

For the own-root checks, the positive real root in \(Y\) lies in \((23,24)\), so the corresponding \(z>0\) lies in \((1.95,2)\), and the two large-variable values \(6z^3-1,6z^3+1\) lie strictly between 41 and 54, and differ by 2. Together with \(Y\in(23,24)\) these are all different up to sign from \(63,29,54,9,41\). The actual numerator \(N(Y)=34Y^2+8031Y-214963\) is strictly negative on \([23,24]\). Thus the same irreducibility/resultant checks give a genuinely live q face and all protected raw/signed-score residues outside finitely many q. The positive source/negative comparison constants are now \((63,9)\) and \((29,54,41)\). None of their cross differences equals 2; their constant pair sums in the first three moments are distinct across shores, and the fixed negative triple has score \(250774\) strictly between \(63^3\) and \(64^3\). The exact signed raw total is \(Y-54\). The preceding elementary large-\(z\) comparison verifies all the same private exclusions.

At each prime in this pool choose one root of \(\Gamma_1\), and lift it by a fixed amount of CRT so that \(z(q)\equiv25\bmod11^{s_0}\) while \(1\le z(q)\ll_{s_0}Q\). If desired choose between two successive such lifts spaced by \(q11^{s_0}\) to make \(v_q(D)=1\): the roots of the fixed quartic are simple at the retained q, and at most one of those lifts can be a root modulo \(q^2\). A given integer \(z\) is again used by only \(O_{s_0}(1)\) prime names, from the nonzero polynomial \(\Gamma_1(z)\) of size \(O_{s_0}(Q^4)\). The whole-palette sampling proof of §2 is unchanged, with constants depending on the fixed local precision. This gives linearly many **unshifted** superlinear q names on one fixed actual prefix, even after conditioning on this genuine full old signature, original \(p\mid d\), and the specific old unbalanced p-pole data. It does not handle fixed raw height \(n^2\), a growing old prime, or supercritical global mass.

The [extended exact test](../experiments/check_support_growing_unshifted_prefix_names.js) verifies 24 new such actual primes in a 77-root palette, exact individual old depth 1, old \(H\) and angular values, unshifted q-depth 1 and old \(d\ne0\) with \(11\mid d,\ 11^2\nmid d\). All 24 survive their whole-palette q masks and pass all private exact collision tests.
