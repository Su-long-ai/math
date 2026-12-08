# Polynomial-height, many-source signed-shadow comparison with polynomially many true private lag circuits

**The unrestricted scalar problem remains open.** The [original same-full-source reservoir](https://github.com/Su-long-ai/math/blob/856b1ec9694be70264fbfd04f23978d1e8706ac5/checkpoints/original-source-fixed-private-prime-lag-circuits.md) has an exact integer zero-sum along each real head–mate cycle and private genuinely assigned primes. Unlike the [previously constructed thick cells](https://github.com/Su-long-ai/math/blob/00f2a3cf514c19dafbcd5e81acb246d23b41d0ce/notes/support-polynomial-height-thick-crossed-chart-returns.md), the present comparison has a **polynomial number of private raw head–mate returns through each seed**, not merely two. It also has polynomially many different real sources at one common exact level with the same fully physical target seed. This construction has **thin** native cells, not the thick diffuse old stock.

## 1. A simultaneous Mahler gluing with honest positive roots

Use the normalized row notation \(F=(h,z;b,d)\), score \(G=h^3-z^3\), exact level \(C=G+b^3-d^3\). The starting integer identity is
\[
  11^{12}-2^{12}=14340^3+5745^3.
\]
Write \(c_1=16,c_2=14641,h_0=14340,z_0=5745\); then \(C=h_0^3+c_1^3=c_2^3-z_0^3\). Set \(U(t)=9t^4,\ V_\pm(t)=9t^3\pm1,\ W_\pm(t)=9t^4\pm3t\). These satisfy by expansion
\[
 U^3-W_-^3-V_-^3=1,\qquad U^3+V_+^3-W_+^3=1.
\]
Put \(H(T)=c_1 U(11T)=c_2 U(2T)\), \(Z(T)=c_1W_-(11T)\), \(D(T)=c_1V_-(11T)\). Then the three following are **true, distinct, positive rows** at \(C\) for all sufficiently large integers \(T>0\):
\[
 F_1(T)=(h_0,Z;H,D),\qquad
 F_2(T)=(H,Z;h_0,D),\qquad
 F_3(T)=(H,z_0;c_2 V_+(2T),c_2W_+(2T)).
\]
The bridge is exactly the exchange of the two physical positive roles in \(F_1\); no synthetic roots enter it. The two hidden lower roots of different targets are not assumed disjoint (the original raw-shadow statement allows this).

For the shared target seed \(F_0\) take
\[
 F_0=(h_0,z_0;b_0,d_0),\quad
 (b_0,d_0)=\frac{(1089331722313665,6067643861536)}{189613864529}.
\]
Direct integer multiplication shows \(b_0^3-d_0^3=c_1^3+z_0^3\) (these are the tangent construction on that binary cube sum). Consequently each \(T\) gives the raw C4 \((h_0,z_0),(h_0,Z),(H,Z),(H,z_0)\), all at one exact \(C\). For \(T\ge2\) the variable head is strictly increasing and its mate is distinct: \(H(T-1)<Z(T)<H(T)\), since \(H(T)=9\cdot16\cdot11^4 T^4\) and \(H(T)-Z(T)=3\cdot16\cdot11T\). In particular different integer parameters give pairwise internally vertex-disjoint raw paths with disjoint raw roles once parameters are sufficiently large.

The real sources come from a different fixed binary cube representation of \(C\). Let
\[
 \begin{split}
 B_*&=207652616570558904085047527090266702308938123648660801,\\
 h_*&=13289767266686585939441632327568810421287606263814858816/B_*,\\
 c_*&=2977738434762111432702457515061579426927087272201542137860/B_*.
 \end{split}
\]
These are fixed positive rationals satisfying \(h_*^3+c_*^3=C\), as direct multiplication verifies. Set
\[
                    E(S)=(h_*,c_*W_-(S);c_*U(S),c_*V_-(S)).
\]
It is always at this same \(C\). Its exactly varying physical score is \(g(S)=h_*^3-[c_*W_-(S)]^3\). The constants \(h_*,c_*\) are *not* being chosen separately at each prime. In particular it is important not to choose \(h_*=c_1,c_*=h_0\): then one of the natural recuts forces an actual signed score alias in the match.

Let \(D_*\) be twice the product of the two fixed rational denominators just displayed (including the seed denominator). The final physical roots are all of the normalized roots multiplied by \(D_*\), so they are positive integers. The original exact level is \(D_*^3 C\), all old score lags are genuinely divisible by \(Q=2\), and good large native primes ignore this fixed scale. It produces no live growing old phase.

## 2. Real phase and raw isolation certificates

Use the usual native \(H'\) and \(I\) in the unreflected roles \(E=(h,z;d,b)\), \(F=(H,Z;D,B)\). On true co-score rows \(G(E)=G(F)\) modulo the prime, use the [same literal own-root formula](https://github.com/Su-long-ai/math/blob/57b3ff0baf4eba043d38f09c7e7f2c756ff0d270/notes/support-literal-alternate-rootwise-crt-splice.md#2-fold-the-cg-congruences-by-the-genuine-own-root-differences), and \(I=C(j-r)ks(k-s)(jk-rs)\) with \(j=h-z,k=d-b\), similarly \(r,s\). The following distinct modular certificates all use \(p=401\):
\[
\begin{array}{c|r|r|rr}
 \text{given real target chart}&S&T&H'&I\\\hline
 F_0&328&-&43&235\\
 F_1&1&220&332&144\\
 F_2&1&199&297&97\\
 F_3&3&107&323&70
\end{array}
\]
The \(F_0\) score congruence is simple in \(S\); each of the other three is simple in \(T\). The gates checked together with the corresponding congruence are (i) signed raw and individual cubic-score isolation of the active eight slots; for \(j\ge1\) this holds even on the distinct physical integers in \(E,F_0,F_1(T),F_2(T),F_3(T)\); (ii) both actual \(H',I\) live; (iii) for \(j\ge1\), the other two path scores and the fixed seed score are *not* congruent to the source score. Repeated physical integers between \(F_1,F_2,F_3,F_0\) are included just once in the additional unary check, not reinterpreted as independent variables.

Fix the indicated \(S\) temporarily. Hensel lifts each simple certified target root in \(T\) to an algebraic 401-adic root in characteristic zero, keeping every indicated nonzero gate. In the two-variable plane curve \(G(F_j(T))=g(S)\), this gives a smooth characteristic-zero point where the projection to \(S\) is étale; hence its geometric component dominates the \(S\)-line. Each component is defined over a **fixed** number field (the equation and parameters do not grow); select the indicated open on one geometrically integral component. Similarly the seed equation has a good root in a fixed number field. Take the normal closure of the finitely many fields. For all sufficiently large completely split primes \(p\) the components and opens descend with the same flags; each such nonempty open curve has \(p+O(\sqrt p)\) points at \(p\), using Hasse–Weil on its bounded-genus normalization and the degree bound on excluded points. Its bounded projection degree in \(S\) gives \(\gg p\) accepted residues \(S\) for each of the three charts separately. No independence of the three accepted subsets **at one prime** is needed. A fixed-field prime-counting [Chebotarev theorem](https://msp.org/ant/2019/13-5/ant-v13-n5-p02-s.pdf) supplies \(\gg P/\log P\) common good primes in each sufficiently large dyad.

## 3. Many true sources, and enough independent large prime names without an exponential CRT modulus

Fix \(\beta>0\), \(0<\alpha<1/4\) and an auxiliary size \(B\to\infty\). Choose \(b=\lfloor B^\alpha\rfloor\) real sources and \(s=\lfloor B/b\rfloor\) candidate paths per source; take \(P=B^{1+\beta}\). First assign \(b\) different good primes \(p_{i,0}\) to the seeds. For each \(i\) choose \(S_i\) in the corresponding simple seed congruence, using a uniform progression multiplier in an interval of length \(\lfloor P^4\rfloor\) above 1. The primes for the three future charts do not include any seed prime.

For fixed \(i,j\in[1,3]\), the expected number of good \(p\)'s for its random \(S_i\) in the fixed split-prime bank of size \(K\gg P/\log P\) is \(\gg K\) by §2. Membership in the accepted set for two different primes is independent in the exact CRT average over their product. In the common short polynomial interval of multipliers each marginal and joint probability has error \(O(P^2/P^4)\), since the multiplier step \(p_{i,0}\) is coprime to both primes. Therefore the variance is \(O(K+K^2/P^2)\) and the chance of having less than a suitably small fixed constant times \(K\) good primes is \(O(K^{-1}+P^{-2})\). Sum over \(3b\) tests. This gives a *single true* choice of all sources, with plentiful eligible primes in every needed chart, rather than applying Chebotarev in a moving field after choosing a large \(S_i\).

The following further static screens preserve the same conclusion. The \(S_i\)'s can be taken distinct and their growing raw roots avoid all fixed seed roots and any earlier distinct source root: equality of these fixed-degree polynomials gives \(O(1)\) exact multiplier choices per comparison, and the total probability is \(O(b^2/P^4)\). The fixed actual root \(h_*\) shared by sources is of course a single integer. At the prescribed seeds \(p_{i,0}\), a foreign source must not alias any of the intended eight raw or signed individual cube labels, or give the seed score. By conditioning on \(S_i\), the other \(S_l\) have atom \(O(1/P)\) modulo \(p_{i,0}\); polynomial root bounds show the total failure probability is \(O(b^2/P)\). For the moving-prime banks, before evaluating foreign sources pick one accepted \(T\bmod p\) at each candidate good \((i,j,p)\) as a function of \(S_i\bmod p\) only. Conditional on \(S_i\), the expected poisoned-mark count from foreign \(S_l\)'s is \(O(K b/P)\) per group and chart, by the same bounded-degree argument. Poisoning here includes foreign first-score equality to the marked score or the fixed seed score and signed raw/score aliases to the marked eight. Markov and a union over \(3b\) tests discard only \(O(b^2/P)=o(1)\) of the source choices. Fixed seed/target moduli and other fixed integer constants exclude just finitely many primes.

For this one choice of sources, greedily assign \(3bs\) *different* candidate primes \(p_{i,\ell,j}\) to paths and charts \(j=1,2,3\), never using a seed prime. This is possible because \(3bs+b=O(B)=o(K)\). All are genuine large primes in the same dyad. At each chosen mark prescribe its already accepted value of the parameter \(T_{i,\ell}\bmod p_{i,\ell,j}\). At \(p_{i,0}\) choose any residue avoiding the \(O(1)\) forbidden values where a path score hits the seed score or a variable raw/score root aliases the seed's actual eight labels. All the varying values here are nonconstant univariate polynomials, so such a choice exists. The three chart congruences and the seed exclusion use **only four primes per path parameter**, along with its fixed source's one-prime condition; their CRT modulus is \(O(P^4)\). Choose each path's positive multiplier independently from a length-\(P^2\) interval above 1. Then \(T_{i,\ell}=O(P^6)\); \(S_i=O(P^5)\). Every final raw root is \(O(P^{24})\) apart from the fixed scaling constant \(D_*\).

## 4. Strict prime privacy and retention on actual weights

At each prescribed path prime, its own certified \(T\) gives a true prime factor of the marked score lag, and the other two lags of that path and the seed lag are units. At a foreign path fully independent of this prime, the random progression multiplier gives residue atom \(O(1/P)\). Thus a fixed prescribed prime has probability \(O(bs/P)=o(1)\) of seeing any foreign variable target aliasing an active eight-slot raw/individual score label or any foreign designated lag divisible by that prime. We can also forbid every foreign target score equal to the addressed score at that prime, so the displayed marked score cell is thin even on the whole chosen roster. These are all univariate bounded-degree conditions in the true foreign path parameter, with actual sources fixed. At a prescribed seed prime the same estimate applies to foreign paths, whereas every path of its own source was pre-screened using its fourth congruence. Foreign seed lags at path primes were excluded in the source-choice step, and foreign seed lags at seed primes likewise. Constants shared by the rows are always treated as identical physical integers.

Delete each path spoiled by a bad mark, and every source with a bad seed or with more than half its paths lost. Expected spoiled paths are \(o(bs)\) and expected bad seeds \(o(b)\). One may concurrently exclude all equal exact \(T\) values by the same probability \(O(B^2/P^2)=o(1)\). The actual nonzero lags, including those on the same path, may be required to have distinct magnitudes except for the seed counted once: across paths this follows from univariate root bounds as above, and within one path \(G_j-G_k\) and \(G_j+G_k\) are nonconstant for \(j\ne k\) (degrees 12 except \(G_2\) and the cancelling sum \(G_1+G_3=g(F_0)+G_2\), of degree 9). Fixed seed scores and current source scores are constants in those tests. The individual fixed seed lags for different sources are distinct by strict monotonicity. All zero lag exceptions are also thereby removed. Consecutive proper subsums are nonzero because true endpoint cube values are distinct and an odd segment differs from the current source score; alternatively length four and distinct nonzero magnitudes plus exact full closure require all proper subsums to be nonzero. The same screening here has simply been included before normalization, not selected after an additive mode.

As a consequence we retain \((1-o(1))b\) sources each with \(\ge s/2\) paths, all with the same actual \(F_0\) seed and its corresponding source-specific prime. Every selected exact lag, with the common actual \(Q=2\) stripped, has its own private assigned dyad-prime factor, and no such prime divides another selected term anywhere, except the legitimate reuse of one seed inside its own family of circuits. Distinct parameters give distinct actual intermediate head values and role-separated raw paths as in §1. Thus the raw alphabet has \(n\asymp B\), polynomial height \(M\ll n^{24(1+\beta)}\), \(b\asymp n^\alpha\) true full source quartets, and \(s/2\gg n^{1-\alpha}\) actual privately colored raw-shadow C4 returns per seed. The physical weights can all be 1. Each selected native edge has eight actual different raw roots and the same literal unit \(H',I\) (constant scalar rescaling in the old chart).

The actual integer circuits obey the exact private-prime relation of 856b on this stock. Nevertheless, at any one displayed native score cell there is only the intended true source–target pair on these shores. For a common ordinary \(A\) and arbitrary static tame factors, the complementary path phases at any true seed have the exact self diagonal of the [whole-path estimate](https://github.com/Su-long-ai/math/blob/b99bc0a317252f1b5f3f645a9f6c20b1dd5a4edb/notes/support-source-fixed-rainbow-path-self.md); nonseed prime supports are disjoint even across these sources. In fact the **unthinned displayed rectangular edge matrix** has the deterministic self-scale upper for **every** choice of its unit phases. Outside the shared \(F_0\) column, each true target quartet belongs to exactly one displayed source (it includes the unique intermediate raw head or mate of its path); distinct path parameters separate these by §1. If \(d_i\) is the number of nonseed targets of \(E_i\) and \(u_i\) its unit phase on \(F_0\), the row Gram is exactly \(\operatorname{diag}(d_i)+u u^*\). Hence its operator norm is \(O(\sqrt{s+b})=O(\sqrt s)\), and its diagonal lower is \(\gg\sqrt s\). With arbitrary separated row/column weights under cap 1 the same upper follows by norm contraction. This is a genuine polynomial-height comparison for the private integer zero-sum and its original active-phase transport. It is not a statement that all paths in a thicker cohort behave similarly without static conditioning.

**Scope.** The chart has thin native cells and only \(O(n)\) marked edges on its displayed stock; the needed \(U/n\gg n^c\), \(R=U/P\gg n^{c'}\), growing live \(Q\), and original diffuse excess normalization are not supplied. Nor can this be combined with the earlier thick chart by renaming its level or its p's: the present \(C\) comes from a different normalized arithmetic representation. In particular this does not refute a use of real private raw circuits *together* with a thick high-mass stock, or solve the original fifth-scale theorem.

[Exact integer regression](https://github.com/Su-long-ai/math/blob/780236deaec0219404bc4a3ac6262650deecce41/experiments/check_growing_mahler_private_raw_circuits.js) uses three distinct full sources, four raw-shadow private circuits per true seed, 74 positive integer roots with up to 161 digits, bona fide dyad primes in [20011,40022], 39 literal active mixed edges, 1,482 exact cross-lag privacy checks, and 36 exclusive nonseed CRT phase coordinates. It verifies all actual rational-identity, global prime-factor, and H′/I scale readbacks. As in the other regressions, this finite dyad does not substitute for the split-prime/variance argument.
