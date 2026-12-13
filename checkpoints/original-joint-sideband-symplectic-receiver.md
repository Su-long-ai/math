# A joint native symplectic receiver for the smooth sideband comb

**Conditional receiver, not a signed supplier.** The full sum over the nonzero auxiliary residues can be bounded, without summing individual frequency bounds. The kernel below is the literal sum of two physical swap gaps. Its separated weights must be the same at every auxiliary residue, although they may depend on the actual real angle. The signed lower after this swap is still missing.

Let \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n,\ M\le n^{C_0}\), with fixed integral cubic \(f\). Write \(L=n^{o(1)}\). Choose the old prime \(p\asymp n\) and a typical independent prime \(q\asymp n^\beta\), \(0<\beta<1\). Use the actual original cells \((H,t)\), where an owner \(P=(x_1,x_2,x_3,x_4)\) has
\[
      H=f(x_1)+f(x_2)-f(x_3)-f(x_4),\qquad
      t=f(x_1)+f(x_2)\pmod p .
\]
All corners within one matched cell have exactly the same integer \(H\). Let \(W_p\) count the unweighted ordered edges in these cells. It is \(\le L(T_8/p+n^4)\) for typical \(p\): each nonzero difference of positive-pair scores has only divisor-many dyad primes, and the zero difference costs \(T_4^2\le Ln^4\).

In block \(i=1,2\) write \((u_i,r_i)=(x_{2i-1}+x_{2i},x_{2i-1}-x_{2i})\) for the true source and \((v_i,s_i)\) for the target. Use the fixed literal test
\[
                 \Delta(P,Q)=\sum_{i=1}^2r_i s_i(u_i-v_i)\pmod q .
\]
A fixed nonzero scalar multiple, or reversing one of the two fixed block signs, makes no difference.

For \(G(v)=|F(v)|^2|F(v+d)|^2\) at one true real \(d\), write \(m=\int G>0,\ I_G(\eta)=\int G(v)G(v+\eta)\,dv,\ \nu(H)=|\widehat G(H)|^2\). Let \(C\) be a coarse integer with
\[
                    C^{-1}\sum_{a\bmod C} I_G(a/C)\le Lm^2 .
\]
For fixed \(d\) and \(C\asymp \int G^2/m^2\), almost every prime in a fixed comparability band suffices by ordinary divisor averaging. Alternatively when \(H(d)\ge T_8/L\) the same control follows uniformly in such \(d\) at typical \(C\) for that scale, using the nonnegative original \(d=0\) coefficient bound. No independence of \(d\) is needed in the row operator.

For \(|w_P(\eta)|,|w'_Q(\eta)|\le1\), fixed across the frequencies \(j\), define \(S_j(\eta)\) to be the sum of \(w_P(\eta)\overline{w'_Q(\eta)}e_q(j\Delta(P,Q))\) over exactly these genuine old matched cells. In particular the actual real \(d\), actual literal slot retune, and any fixed source-only masks may be included in the separated weights. Then
\[
\boxed{\left|\frac1{m^2 Cq}\sum_{a\bmod Cq} I_G(a/(Cq))
     \sum_{j\ne0\bmod q} e_q(ja) S_j(a/(Cq))\right|
       \ \ll L\left[q^{5/2}\!\left(n^4+\frac{n^6}{pq^3}\right)
                           +\frac{W_p}{q}\right].}                       \tag{1}
\]
In the [genuine sideband identity](original-smooth-two-tooth-nonzero-sidebands.md#3-summing-the-long-quotient-list-without-absolute-values), (1) is a receiver on the entire family \(k\not\equiv0\bmod q\), not on a hand-selected residue. At \(q\asymp n^{1/3}\) the first two terms are \(Ln^{29/6}\), saving a fixed power relative to \(T_8/p\) if \(T_8\ge n^{5+\delta}\), \(\delta>5/6\). It does not establish that the actual positive nonzero layer remains large after this modulation.

## 1. The full auxiliary field matrix

Summing the test in \(j\ne0\) gives \(q\big(1_{\Delta=-a}-1/q\big)\) exactly, with no triangle inequality over \(j\). In a block where both true raw differences are units mod \(q\), the change \((u,r)\longmapsto(r,ur)\) is one-to-one. In \(s\) such active blocks, \(\Delta\) is a nondegenerate symplectic bilinear pairing on \(\mathbb F_q^{2s}\).

Put \(K_c(X,Y)=1_{\Delta(X,Y)=c}-1/q\) on nonzero \(X\) and all \(Y\). Nonproportional source rows have inner product zero: their two linear equations in \(Y\) are independent. For dimension \(D_1=2s\), a row has squared length \(q^{D_1-1}-q^{D_1-2}\). For \(c\ne0\) distinct proportional rows have inner product \(-q^{D_1-2}\); for \(c=0\) they coincide. Each proportionality block has at most \(q-1\) rows, so
\[
                  \|K_c\|_{2\to2}\le
              \begin{cases}
                    q^{s-1/2}, &c\ne0,\\
                    q^s,       &c=0 .
              \end{cases}                                             \tag{2}
\]
Restrictions of rows or columns preserve these bounds. Separated complex row and column weights are allowed. The translated \(c=0\) label is exceptional, not just the single real angle \(\eta=0\).

## 2. Real raw-residue collision payments

Let \(r_q(v)\) count true ordered raw pairs \(x,y\in A\) with \(x\equiv y\bmod q\) and \(f(x)-f(y)=v\). A typical \(q\) has \(N_q=\sum_{v\ne0} r_q(v)\le Ln^2/q\) by the divisor bound for the nonzero raw gaps. Exact score factorization gives \(\sup_{v\ne0}r_q(v)\le L\), while \(r_q(0)\ll_f n\). Set \(C_q=r_q*r_q\). Then
\[
 C_q(0)\le Ln^2,\quad
 \sum_{v\ne0}|C_q(v)|^2\le L(n^6/q^3+n^4/q),\quad
 \sum_v|C_q(v)|\le Ln^4/q^2.
\]
The second inequality splits \(r_q(0)\delta_0\) from \(r_q\) and uses Young on the nonzero part. In a single genuine old cell, collect actual owners by their four raw residues mod \(q\). Over all cells, their squared multiplicities sum to
\(\sum_{v:p\mid v}C_q(v)^2\): the positive-pair difference must be divisible by \(p\), and the negative-pair difference equals it as an integer. Choosing \(p\) typically with \(q\) fixed and using the polynomial-height divisor bound on nonzero \(v\) gives
\[
                          S_{\rm full}\le L(n^4+n^6/(pq^3)).       \tag{3}
\]
Weights of modulus at most one do not enlarge these multiplicities. They can be chosen after the angle, \(d\), or a selection of actual owners within the checked stock.

For one active block project out the raw residues of the inactive block. Suppose a given shore is singular in that block, so its actual inactive pair must be congruent raw modulo \(q\). Let \(b_q\) count the *score sums*, rather than differences, of such raw-congruent pairs, and \(b\) the unrestricted score sums. For the positive raw interval and fixed cubic, \(b_q\le b\le L\) by the true binary divisor bound (the finite initial nonmonotone range is harmless). Also \(\|b_q\|_1\le Ln^2/q,\ \|b\|_1=n^2\). For this shore the projected squared collisions equal, up to possible restrictions of the actual row membership,
\(\sum_{v:p\mid v}(b_q*\widetilde b_q)(v)C_q(v)\). This statement is symmetric in the two blocks because the difference of their two true score sums is the cell total. The \(v=0\) part is \(\le Ln^4/q\); the unfiltered nonzero part is \(\le L(n^2/q)(n^4/q^2)\). For an unrestricted opposing inactive block replace \(b_q\) by \(b\). Thus the two projected squared budgets, for typical \(p\), are respectively
\[
               L(n^4/q+n^6/(pq^3)),\qquad L(n^4+n^6/(pq^2)).       \tag{4}
\]
If both inactive blocks are singular, both shores have the first bound. One inactive block always supplies at least one such singular shore. All estimates concern absolute true owner counts and are uniform in arbitrary phase choices. The two typical choices fit together: use the \(q\)-dyad divisor mean on raw gaps, the \(p\)-dyad mean on the resulting finitely many nonnegative inventories, then Fubini or joint Markov on \((p,q)\).

When neither block is active, the pairing is identically zero. If \(q\) divides some nonzero actual raw gap, Markov over \(q\) gives at most \(LW_p/q\) such physical edges for typical \(q\) once \(p\) is fixed. If this does not occur, two binary blocks have true repeated endpoints. Fix their two repeated roots: the other four roots then lie in a single difference of two binary scores (or in one four-score total if both repeats are on the same shore). Each costs at most \(Ln^2\) by \(T_4\) or the binary sum divisor bound. These genuine diagonal edges cost \(Ln^4\). Joint Markov allows this \(q\)-criterion simultaneously with (3) and (4). There is no loss of \(q\) times the singular mass in a later lower-bound step; it is included in the receiver.

## 3. Reassemble the comb, including its singular angular labels

At a fixed \(a\not\equiv0\bmod q\), (2) and (3) give \(Lq^{5/2}(n^4+n^6/(pq^3))\) for two active blocks, after the exact prefactor \(q\). For one active block, (4) and Cauchy across the old cells give at most \(Lq^2(n^4+n^6/(pq^3))\). The \(a\equiv0\bmod q\) residue increases these operator bounds by at most \(q^{1/2}\), but it is the actual thinner \(C\)-comb. Its weighted measure divided by \(m^2Cq\) is at most \(L/q\):
\[
          \frac1{m^2 Cq}\sum_{\substack{a\bmod Cq\\q\mid a}}
                                 I_G(a/(Cq))\le L/q .
\]
The unrestricted comb average is \(\le L\), because by Fourier orthogonality it retains only a subset of the nonnegative coefficients \(\nu(H)\) of the \(C\)-comb. For zero active blocks, \(qK_{-a}(0,0)\) is \(-1\) on nonzero \(a\bmod q\), and \(q-1\) on the exceptional thinner comb; hence it costs \(L\) times the true edge inventory, not \(Lq\) times that inventory. These observations give (1).

An individual-frequency version of (2) merely uses the full nonzero finite Fourier matrix and norm \(q^s\). If the quotient \(k\) is fixed within a cell by an independently chosen true neighbor and that cell's total neighbor weight has already been capped, then \(q^2(n^4+n^6/(pq^3))\) suffices on the regular blocks. This is a different organization of the marked weighted ledger; it does not follow by summing arbitrary sideband-index-dependent separated weights in (1).

The finite [companion](../experiments/original_joint_sideband_symplectic.py) checks the proportionality blocks of (2) exactly and checks (3), (4) and the collective complex sign identity on literal cubic owners with exact total and old mark. The signed-supplier gap is not an experimental claim.
