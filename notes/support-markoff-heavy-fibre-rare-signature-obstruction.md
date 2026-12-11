# A genuine thick smooth line-free Markoff stock need not supply rare auxiliary signatures

This note tests the supply side of [the variable-match larger-sieve receiver](https://github.com/Su-long-ai/math/blob/6ecc0dd6fac5c529676bb09b525b50633ed70544/notes/support-markoff-fresh-raw-denominator-and-orbit-singletons.md#9-different-genuine-hs-an-unconditional-large-sieve-receiver-for-supplied-rare-patterns). It does **not** refute the unrestricted scalar eighth-moment target. The counterexamples below are automatically removed by earlier cubic-score and geometric upper bounds. What they rigorously refute is a universal supply claim from thick actual five-anchor cells, properness, and smooth line-free geometry alone.

## 1. Two exact pure-cubic families with many independent actual five-anchor cells

Use the two polynomial triples
\[
 \begin{split}
 \mathcal M(s)&=(9s^4,\,3s-9s^4,\,1-9s^3),\\
 \mathcal W(s)&=(1+6s^3,\,1-6s^3,\,-6s^2).
 \end{split}
\]
Their cubic scores are 1 and 2, respectively, by expansion. The first is Mahler's identity (see [Browning–Wilsch, (1.2)](https://arxiv.org/pdf/2407.16315)); the second is the classical Werebrusov identity (see [the original experimental work *New integer representations as the sum of three cubes*](https://www.ams.org/journals/mcom/2007-76-259/S0025-5718-07-01947-3/S0025-5718-07-01947-3.pdf)). For large positive \(s\), each has one positive and two negative coordinates. Use the notation \((a,c\mathcal U(s))\) for the four signed actual entries consisting of \(a>0\) and the three signed coordinates scaled by \(c>0\), where \(\mathcal U\) is one of the two triples. It is therefore a balanced two-plus-two-minus **actual** signed quartet.

For the Mahler family use
\[
 (a,c;b,d;T)=(12,1;10,9;1729),\qquad
 12^3+1=10^3+9^3.
\]
The active and opposite shores are respectively \((a,c\mathcal M(s))\) and \((b,d\mathcal M(v))\). Let \(s,v\) each run over an \(N\)-term progression of positive integers \(1\bmod6\), starting at a sufficiently large fixed constant. The underlying physical unsigned roots are all independent across the six families and the two marked constants except that the constants are deliberately reused as anchors: on the active side their 3-adic valuations are \(2,1,0\), and on the opposite side \(4,3,2\); the sole coinciding valuation type, the active first coordinate and opposite third coordinate, is separated by odd versus even. Each family is strictly increasing in absolute value. The resulting alphabet has \(6N+2\) distinct positive roots at height \(\asymp N^4\).

For Werebrusov use
\[
 (a,c;b,d;T)=(11,4;1,9;1459),\qquad
 11^3+2\cdot4^3=1^3+2\cdot9^3.
\]
Let \(N\le s<2N\), \(3N\le v<4N\), and use \((a,c\mathcal W(s))\), \((b,d\mathcal W(v))\). Within each side the two cubic root families are different modulo \(6c\) (or \(6d\)), and the quadratic one is zero there. The right quadratic interval is entirely above the left quadratic interval, and the right cubic intervals entirely above the left cubic intervals. For large \(N\) both quadratic intervals are below both cubic intervals. Thus again the complete alphabet has \(6N+2\) physically distinct roots, now of height \(\asymp N^3\).

In both examples all \(N^2\) pairs of shores have the actual original cubic conservation law. Moreover only \(O(N)\) can fail the proper vanishing-subsum condition. In the Mahler example the four full or empty triple contributions are the four constants \(1728,1,-1000,-729\); in the Werebrusov example they are \(1331,128,-1,-1458\). Neither list has any nonempty proper zero subsum. If a purported subsum takes strictly part of one of the variable triples, its score is a nonconstant polynomial in that side's parameter of degree at most 12: a single root score is nonconstant, and a two-root sum equals the constant full-triple score minus the omitted nonconstant root score. For every fixed opposite \(v\) this gives \(O(1)\) exceptional \(s\) whenever the active partial polynomial is present. If the active subsum is constant but the opposite partial polynomial is present, it excludes only \(O(1)\) opposite parameter values \(v\), for all \(s\). There are only finitely many actual subsets of slots. Thus \(N-O(1)\) of the genuine five-anchor cells \((a,\hbox{entire opposite true shore})\) each have \(N-O(1)\) original proper completions.

The active raw readout is respectively
\[
        h(s)=13+3s-9s^3,\qquad h(s)=19-24s^2,
\]
an injective degree-three or degree-two function on the chosen interval, with \(h<0\). Since \(T>0\), the actual Markoff parameter \(\mu=(64T/h^3-4)/3\) is negative, making these projective fibres smooth (\(\mu\ne0,4\)) and affine-real-line-free. Indeed any affine line on a Markoff fibre has a constant coordinate: on a line with all three coordinates nonconstant the degree-three product could not be canceled by squares. In a constant-coordinate plane the quadratic conic splits into lines only when the constant is \(c=\pm2\), which then requires \(\mu-4\ge0\) for a real line, or when \(\mu=c^2\), also impossible for \(\mu<0\). The separate infinity divisor is the usual coordinate triangle.

In particular a uniform \(M^{o(1)}\) bound per genuine five-root cell, even after imposing smooth line-free true Markoff geometry and properness, is false. The two examples give \(\asymp M^{1/4}\) or \(M^{1/3}\) completions per cell. The alphabet can also be padded by arbitrary other true positive roots to critical height \(M\asymp n^2\), retaining \(N\asymp n^{1/2}\) or \(n^{2/3}\) completions in those witness sub-rosters. We do not assert that no other octets are created by padding.

## 2. Uniform failure of rare-table supply on those actual sub-rosters

Fix one of the \(N-O(1)\) surviving opposite choices. At any good prime \(q\), let an arbitrary early table prescribe at most \(D\) character patterns on \(r\) prescribed matching-power ports \(t_i/(h+c_i)^k-\beta\). The table may depend on the entire five anchors, and may vary with \(q\); it may allow any of the five exact recuts. It cannot depend on the unresolved \(s\) or its \(h(s)\). Here the good conditions, units, and congruence class of \(q\) are those in the linked receiver. That receiver's complete finite-field Weil estimate gives, for \(q\asymp P\),
\[
 \#\{h\bmod q:\ {\rm table\ match}\}
 \ll_k D\bigl(q/\ell^r+r\sqrt q\bigr),
\]
allowing the constant-numbered recuts. The actual polynomial \(h(s)\) has degree at most three and nonzero leading coefficient at every sufficiently large good prime. For each residue \(h_0\) it hits \(h_0\bmod q\) at most three times per complete period of the chosen parameter progression; this holds also for the Mahler step 6 because \(q\nmid6\). Thus the **whole true \(s\)-stock** in this early cell matches the table at \(q\) at fraction at most
\[
       O_k\!\left((1+q/N)D\bigl(\ell^{-r}+r/\sqrt q\bigr)\right).
\]
The finitely many deleted improper \(s\)'s do not affect this bound by more than a constant. In particular this is uniformly \(O_k(\tau)\) on any bank \(q\asymp P\le N\) with \(\tau=D(\ell^{-r}+r/\sqrt P)\), even with the most favorable early table in each cell at every prime. Summing over the same real h-stock and using Markov, the fraction of genuine completions matching at at least \(f\) of the checking primes is \(O_k(\tau/f)\). The receiver's useful regime \(f^2/\tau\gg\log M\) therefore cannot capture a fixed positive fraction in these examples when \(\tau\to0\). For example, one may take \(r\) a large multiple of \(\log\log M\) and a power-sized checking bank below \(N\).

This argument works on actual positive-root rosters and makes no distribution hypothesis on number fields. It holds uniformly independent of which early cells are considered. Together with the earlier unmarked prime-field and rational independence results, it shows why purely algebraic independence or usual clean-proper restrictions cannot, on their own, give the required positive table concentration on thick actual cells. It does not exclude a theorem restricted to a true fixed-power **global excess**, using further data.

## 3. The examples are already payable: a general early cube-class cut

For a pure cubic let the entire opposite real quartet (four exposed actual roots) fix \(t\ne0\). At that time permit any fixed bounded number of forecasts of rational **cube classes** for \(t-a^3\), where \(a\) will be one actual marked signed root on the other shore. The choice must precede knowing \(a\). This entire original class costs \(Ln^5\), without requiring a curve or any predicting modulus. Indeed for a given nonzero class pick an integral signed cube-free representative \(d\) of polynomial height when there is an actual hit. The equation \(a^3+d y^3=t\) has \(L\) integral solutions by the uniform binary cubic norm ledger (or the split nonzero difference-of-cubes divisor argument). For the zero residual class there is at most one \(a\). Once \(a\) is fixed, expose one further actual root (\(n\) choices) and solve the prescribed two-root score in \(L\) ways, treating cancellations as usual. Multiply by \(n^4\) exposed opposite quartets. Thus both the early residual 1 and the early residual \(2\cdot4^3\) in this note may be removed in advance. More generally the [unmarked one-place family envelope](https://github.com/Su-long-ai/math/blob/77244c376646f405ec45bf92329c87790d9f24b9/notes/support-original-unmarked-one-place-family-envelope.md) pays these two Mahler and Werebrusov polynomial families without assuming an early cube-class list.

Accordingly there is **no** claim that these are counterexamples on the final cleaned stock after these counts, or that they yield \(T_8>n^{5+\delta}\). A genuine general rare-table supply proof must use a global arithmetic invariant or exploit whatever remains after the priced families, not just the size of a single proper, smooth line-free group of physical completions.

## Exact GitHub regression

[Run 48784383212, job 149980816457](https://github.com/Su-long-ai/math/actions/runs/48784383212/job/149980816457) at [e9385e04](https://github.com/Su-long-ai/math/commit/e9385e04acb5a7fefed15fc45e781a47d9cccac9) checked each family at \(N=2304\), with 13,826 different actual positive roots per case, and all 4,096 sampled cross-octets in each case passed the exact proper-subsum test. The tested individual six-bit character tables at the 17 displayed primes had best single-pattern fractions no larger than \(0.095\) (the exact values and both physical rosters are logged). This is a finite consistency check, not the asymptotic proof.


## 4. Even the ordered real score CRT data need not carry the raw probe signs

The Werebrusov family gives a sharper obstruction to a score-only transfer. Fix its true \(t=1459\) and five anchors. At any good prime \(p\equiv1\bmod3\) choose a primitive cube root \(\omega\bmod p\). On the three parameter branches \(s,\omega s,\omega^2s\bmod p\), the individual active cubic score residues are **exactly identical, coordinate by coordinate**:
\[
  \mathcal W(\omega s)=\bigl(1+6s^3,\ 1-6s^3,\ -6\omega^2s^2\bigr).
\]
The first two coordinates are unchanged; the third is multiplied by \(\omega^2\), and its cube is unchanged. All anchors on this real comparison are literally the same. The true raw \(h\) is \(19-24s^2\) and need not agree at all on these three branches.

For the genuine one-bit probe with \(k=2,\beta=1\), on its unit chart the sign is \(\chi_p(P(s))\) with
\[
                     P(s)=1459-(19-24s^2)^2 .
\]
Over \( \mathbb Q(\zeta_3)\) the three rotated polynomials \(P(s),P(\zeta_3s),P(\zeta_3^2s)\) are individually square-free and pairwise coprime. The two roots in the \(s^2\) variable for the unrotated polynomial are the two distinct real nonzero numbers \((19\pm\sqrt{1459})/24\). Their nonreal rotations cannot coincide with either of them. Therefore outside a fixed finite prime set the same conclusions hold after reduction, and every joint Legendre sign vector in those three branches occurs at \(p/8+O(\sqrt p)\) parameters in \(\mathbb F_p\) by the same Weil expansion. Removing \(h=0\) in any branch or nonunit real-score slots changes this by \(O(1)\). Thus at every sufficiently large good split prime there is a common score fibre with both raw signs.

The statement iterates over a bank. For any \(p_j\equiv1\bmod3\) selected as above and any exponents \(e_j\ge1\), Hensel lifts \(\omega\) to a cube root modulo \(p_j^{e_j}\); the three rotations still preserve all the genuine ordered individual score residues modulo that prime power. Choose at each prime one orbit supplying both probe signs, and one residue lift for each sign. CRT combines these independently at \(Q=\prod_j p_j^{e_j}\). If the genuine parameter interval length \(N\) is at least a large fixed multiple of \(Q\), each assignment of signs has a physical completion in the same true stock with precisely the same eight ordered score residues modulo \(Q\). Choose one common opposite anchor stock at parameter \(v\in[3N,4N)\) outside the finitely many properness failures and any requested unit conditions; the \(O(1)\) improper active lifts per early cell then do not exhaust a sign assignment. Marks and all opposite roots are identical across all assignments.

This disproves a universal identification of these raw bits from the full modular ordered cubic scores, even allowing genuine prime-square score readings. It is not an obstruction to a method that also reads raw coordinates, is limited to checking banks with enough actual parameter periods, and uses the already payable Werebrusov stock. It asserts no contradiction on a surviving \(n^{5+\delta}\) excess. As a concrete exact check, [GitHub Actions 48787419669, job 149991285153](https://github.com/Su-long-ai/math/actions/runs/48787419669/job/149991285153) exhibited one fixed five-anchor cell with eight genuine proper completions of pairwise distinct \(h\), all eight sign vectors at primes \(31,37,43\), and the same **ordered** eight cubed residues modulo \(31^2\,37^2\,43^2=2432561041\).

The stronger [unit-slot rerun 48787517074, job 149991632044](https://github.com/Su-long-ai/math/actions/runs/48787517074/job/149991632044) has all eight genuine raw inputs units at those three primes, so no zero score residue is used.
