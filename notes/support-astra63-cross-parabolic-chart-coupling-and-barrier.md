# Two prescribed parabolic charts: cross coupling and a score-only barrier

**Exact lower bounds, not a cubic upper.** We use the genuine old
alphabet, height and divisor conventions of the
[parabolic mixed decoder](../checkpoints/original-parabolic-mixed-decoder.md)
and write \(L=n^{o(1)}\). Throughout the near-sixth application has
\(T=n^{6-o(1)}\). Let \(q\asymp n\) be one typical old prime,
\(B\subset A\) its same score-injective alphabet, and \(d\) one
original winning **real** displacement, so \(H_B(d)\ge T/L\).
All chord squares below use actual integer score gaps. Distinct
charts refer to different labelings of this same \(B\) at this
same old \(q\), not separate banks of raw roots or separate shifts.

## 1. Arbitrary labels and two separately prescribed coarse charts

Let \(\mathcal C_1,\mathcal C_2\) be any two partitions of \(B\),
each into at most \(O(R)\) classes of size at most \(L n/R\).
In chart \(i\) keep only nonliteral ordered chords whose two
roots lie in one class of \(\mathcal C_i\). For an actual chord
\(e=(x,y)\) put \(g(e)=f(x)-f(y)\). Write
\[
 b^i_s(t)=\sum_{g(e)\equiv s\bmod q}e(t g(e)),\qquad
 V_i=\sum_s b^i_s,\qquad U_i=\sum_s |b^i_s|^2 .
\]
Thus \(V_i(t)=\sum_{C\in\mathcal C_i}|F_C(t)|^2-|B|\)
is real. Pointwise \(V_i\ge c|F_B|^2/R-n\).
By Parseval **over the old aliases**
\[
 U_i(t)=q^{-1}\sum_{j\bmod q}|V_i(t+j/q)|^2
         \ge \frac{c'}{qR^2}\sum_{j\bmod q}
             |F_B(t+j/q)|^4 1_{\{|F_B(t+j/q)|^2\ge CnR\}} .
\]
Multiply the two lower bounds at \(t,t+d\), and keep the same
alias in their positive product. The two discarded low-angle
contributions to \(H_B(d)\) are at most \(Ln^4R^2\), by
\(T_4(B)\le Ln^2\). For the regime here this is power-smaller
than \(T\). Thus
\[
       \int U_1(t)U_2(t+d)\,dt\ \ge\ \frac{T}{LqR^4}.             \tag{1}
\]
The expansion counts two books, one per chart; within each
book the two chord gaps agree modulo \(q\), and their signed
difference is an integer \(v\). Reverse the second book's
ordering to read the same physical \(v\) and the original
phase \(e(-dv)\). These are the same original integer octets.

The absolute price of removing zero lags and repeated roots
is at most \(Ln^4/R^2\). Indeed each chart has at most
\(Ln^2/R\) horizontal chords. At zero lag apply the divisor
bound for exact nonzero gaps inside each book. At any nonzero
lag a book with a prescribed root has at most \(Ln/R\)
choices: choose its horizontal mate, then the opposite
literal gap is prescribed and has at most \(L\) pairs.
There are at most \(Ln^3/R\) books in the other chart by
choosing two positive sources, one mate and then the last
score residue. Thus all cross-book contacts cost \(Ln^4/R^2\).
A crossed internal repetition costs at most \(Ln^2/R\)
books (choose the shared root and one mate; the score residue
fixes the last root); its partner count is at most \(Ln^2/R\)
at fixed nonzero \(v\). Same-head or same-tail internal
repetitions would force \(v=0\), by score injectivity. This
pays every improper pattern also at a signed displacement.

In particular take two arbitrary preassigned parabolic
labelings, possibly using different affine score coordinates,
even polynomials and chirps. In each, combine consecutive
blocks of \(J\) colours, of size at most \(J\); use
\(R\asymp\sqrt q/J\). We may choose \(J=n^{o(1)}\) large
relative to the actual subpower losses, so (1) dominates all
deletions and gives \(T/n^{3+o(1)}\) with nonzero true common lag.
These two books need not be in the same parabolic table.
The conclusion is that two separately prescribed tables can
be used together, but at coarsened colour resolution.

One of the charts can, if needed, be refined to a literal
low-digit pair and true gap carry at cost \(O_D(J)\) in (1).
First remove the \(LnJ\) chords whose low digits coincide:
for each root there are at most \(LJ\) such mates inside its
coarse colour. This changes \(V_i\) by at most \(LnJ\);
the high-angle threshold remains \(O(L n r)\),
where \(r\asymp\sqrt q\). At a fixed gap residue the two actual
score-representative gaps and the low wrap give at most four
options for the low and high digit differences. The exact
colour difference of a pair in one coarse block has at most
\(2J-1\) options. Once those are fixed, the difference of
\(P\) at two low digits at a nonzero fixed displacement has
degree \(D-1\), hence at most \(D-1\) low pairs for fixed
degree and large \(r\). Split the gap wave into these
\(O_D(J)\) branches and apply Cauchy to keep the sum of
squared branch waves. Its positive alias lower loses that
factor; the improper budgets cannot increase. Selecting
\(J\) sufficiently large still pays all those budgets
after one such refinement. In the refined book the two
true chord pairs have the same low columns and exactly the
same high-digit jump, a slanted rectangle. Its colour
difference need not itself be zero. This argument does
not support refining both charts at arbitrary prescribed
\(d\) with the same margin.

## 2. Fine same-branch rectangles and a centre-only fine pool

For a prescribed fine chart (one chirp and one even fixed-degree
\(P\)), each horizontal chord has different low digits.
Indeed equal low digits and equal fine colour would give
identical score residues. For a fixed gap residue, try the
two actual score-representative gap carries and their possible
low wraps. The known high difference and the equality of colours
give a polynomial in one low digit of degree \(D-1\) with
nonzero leading term. Thus splitting by the literal ordered
low pair and actual high jump costs only \(O_D(1)\) in the
positive square. For \(P(i)=i^2\) the low pair is unique
in each carry branch. In a retained branch two true chords
form a genuine rectangle of this table in its low digit and
fine colour; internal crossed repetition is impossible
because the ordered low columns are different. The proof
with an ordinary second book in the parabolic decoder can
therefore retain this fine first-book refinement at any
winning signed \(d\).

There is also a two-fine-chart statement at the true centre
\(d=0\), when the pair of charts is selected from a pool.
For a fine refined chart \(F\), let \(U_F\) be its sum of
squared branch waves, \(c_F=\widehat U_F(0)\le Ln^{3/2}\),
and \(W_F=U_F-c_F\). On aliases with
\(|F_B|^4\ge L n^{7/2}\), the pointwise lower for \(U_F\)
dominates \(2c_F\), uniformly over such charts of bounded
degree. Indeed the alias contribution is
\(\gg |F_B|^4/(q r^2)\). The removed low part of \(T_8(B)\)
is \(\le L n^{11/2}\). On the high aliases the average
of \(W_F\) over any pool is at least half of the averaged
positive lower. Its squared norm is consequently
\[
               \int \bigl(\mathbb E_F W_F(t)\bigr)^2\,dt
                         \ge T/(Lq^3).
\]
This is a cross average of two fine charts with the exact
zero lag removed, at the centre only. Cross-book contacts
cost at most \(Ln^{5/2}\) per pair: the fine first-book
decoder has \(O_D(n^2)\) books and a prescribed-root contact
in the partner book costs at most \(Lr\) choices. A pair
of fine charts has at most \(Ln^{7/2}\) absolute stock,
by \(O_D(n^2)\) books on one side and at most \(Ln r\)
partners at fixed lag on the other. Thus if forbidden pairs
have sufficiently subpowered frequency below \(n^{-1/2}\)
(e.g. same charts in a pool much larger than \(\sqrt n\)),
they can be discarded. The selected pair can be genuinely
different and both tables finely resolved. This does not
assert the corresponding signed covariance for an arbitrary
fixed pair and a nonzero shift \(d\).

## 3. A score-only obstruction to exploiting the quantifiers

The uniform positivity, alone, cannot exclude the near-sixth
model. Here is a numerical construction satisfying the
polynomial-height and binary-counting premises used by these
old-chart lower bounds, but **not** claimed to be made of
cubic scores. It also meets the near-sixth small-fold premise.

Choose \(\nu\asymp n\) with \(\nu>2n\), \(i\in[1,n]\), and
independent \(w_i\) uniform on an integer no-carry digit box
\[
 D=\left\{\sum_{j<m} B_0^j u_j:\ 0\le u_j<A\right\},
 \qquad A^m=n^{1+o(1)},\quad A,m\longrightarrow\infty,
 \quad B_0=A^C,\ C>2\text{ fixed}.
\]
Arrange \(|D|\ge n\); for example choose \(m\) slowly growing
and take a ceiling for \(A\). Put \(Y_i=i+\nu w_i\).
The scores are distinct and of polynomial height. Each fixed
fold satisfies \(|kY|\le O_k(n)(kA)^m=n^{2+o(1)}\), so
by Cauchy the numerical eighth count is \(\ge n^{6-o(1)}\).

For a fixed nonzero literal numerical difference, the prescribed
residue modulo \(\nu\) fixes the possible ordered index gap
up to at most a constant number of options. The possible
nonliteral translation edges split into constantly many
matchings (their graph has bounded degree). On each matching
the probability of any prescribed literal difference for an
edge is at most \(1/|D|\), independently. The analogous
pair-sum residue condition fixes the mate index, giving a
matching and at most a constant number of literal diagonal
pairs. Hence a binomial tail and union bound over the
polynomially many possible literal scores show that with
positive probability every binary sum and nonzero
difference has \(O(\log n)\) occurrences. In particular
the fourth count is at most \(Ln^2\) and the eighth at most
\(Ln^6\). Actual integer divisor averaging still gives
the fixed injective score alphabet at almost every old
prime, exactly as in the native thinning proof.

All the score-only positives and penalties in the original
old-prime decoder and in §§1–2 then apply to this **same**
numerical score set, with its genuine numerical equalities,
for all the chart parameters in the stated ranges. Thus
quantifying universally over the prescribed polynomial and
affine score charts, or simultaneously using two of them,
is not on its own a contradiction even to near-sixth
small-fold behaviour plus near-Sidon score multiplicities.
A remaining upper must use specifically that the true
integer scores come from one fixed cubic, not only those
score-set budgets.

## 4. Early one-book translations with arbitrary difference-set menus

This is a **linear** receiver/supply, separate from the parabolic map.
It works at any fixed excess. Keep the same old \(q\), the same
genuine \(B\), and the same winning real \(d\).
For a nonzero old score colour \(s\), let \(\mathcal D_s\) consist
of all actual ordered chords with score gap \(g\equiv s\bmod q\)
and put \(b_s(\theta)=\sum_{e\in\mathcal D_s}e(\theta g(e))\).
Let \(K_s(d)\) denote the proper signed mixed count in which both
chords in the first book have this one colour and the second book
is ordinary, with the same nonzero actual lag \(v\). The last two
target roots of the ordinary book are decoded by the same true
integer binary sum. The first two use the shared score translation
\(s\) and the old score-injective \(B\).

Let \(w\ge0\) on \(\mathbb F_q\) have nonnegative Fourier coefficients
and \(w(0)=1\), and put \(W=\sum_s w(s)\). Then if
\[
            W\ge L'\frac{n^2q}{\sqrt T}
                  \le n^{(1-\delta)/2+o(1)} \quad\text{for the threshold at }q\asymp n
\]
with sufficient subpower slack, one has
\[
           \sum_{s\ne0} w(s)K_s(d)\ \ge\ \frac{WT}{Lq^2}.           \tag{2}
\]
Indeed the weighted sum of the \(b_s\)'s, including zero colour,
is real and at least \((W/q)|F_B|^2\) by keeping the zero Fourier
frequency of \(w\). Remove \(b_0=|B|\). On true high teeth
\(|F_B|^2\ge2nq/W\), weighted Cauchy gives
\(\sum_{s\ne0}w(s)|b_s|^2\ge W|F_B|^4/(4q^2)\).
Integrate against the positive ordinary \(G_B(\theta+d)\).
The lost part of \(H_B(d)\) is at most
\(L(nq/W)^2 n^2\) by the fourth moment, paid by the threshold.

At each nonzero \(s\) the true chords are a partial matching in
each orientation. For zero lag the number of first books is
at most \(Ln\), so the ordinary lag-zero partners cost
\(\le Ln^3\) together. Internal crossed repeats require two
chords incident at the repeated root (choose it in \(n\) ways, then
both chords are fixed), costing \(\le Ln^3\) including partners.
Same-head/tail repeats imply \(v=0\). There are at most \(n^2\)
first books in a colour, and at any nonzero actual lag the repeated
or cross-contact ordinary partners cost only \(Ln\) per first book.
Thus per-colour deletion is \(\le Ln^3\), total \(\le Ln^3W\),
smaller than (2) at every fixed excess.

Take \(w=r_{E-E}/|E|\) on any prescribed difference set of sufficient
mass \(|E|=W\). Some nonzero \(s\in E-E\) then gives
\(K_s(d)\ge T/(Lq^2)\). In particular for every \(u\ne0\bmod q\)
the interval dilation \(E=u[1,W]\) provides a shared translation
\(ku\) with \(0<|k|\le W\) (in the nontrivial range \(W<q\)).
Neither a specified singleton below threshold nor a translate
of this difference menu is asserted.

## 5. A second early translation on that already selected book

Fix the good \(s\) of §4. Anchor each chord of colour \(s\) by its
first root \(x\); its mate \(y\) is uniquely determined in \(B\).
For a new nonnegative positive-definite weight \(w_2\) on
\(\mathbb F_q\), \(w_2(0)=1\), \(W_2=\sum_t w_2(t)\), insert
\(w_2(t)\) on \(t=z_x-z_{x'}\) between the two first-book anchors.
Pointwise Fourier expansion gives
\[
 \sum_{e_x,e_{x'}\in\mathcal D_s}
      w_2(z_x-z_{x'}) e\bigl(\theta(g(e_x)-g(e_{x'}))\bigr)
                 \ge (W_2/q)|b_s(\theta)|^2
\]
by keeping the zero-frequency nonnegative square. Integration
against the same \(G_B(\theta+d)\) therefore pays at least
\(W_2 K_s(d)/q\) up to an error \(Ln^3 W_2/q\) from the
already-deleted patterns in \(K_s(d)\).

For any fixed \(t\), one true anchor determines the four old
score residues, hence at most \(n\) possible first books. The
translations \(t=0,s,-s\) are the only internal repetition
possibilities (delete each at cost \(\le Ln^3\), using
\(0\le w_2(t)\le1\)). Exact zero lag across all \(t\) costs
\(\le Ln^3\) by the matching and literal gap bound. At all
other lags cross-book and ordinary internal contacts cost
only \(Ln^2 W_2\). Consequently if
\[
                      W_2\ge L'\frac{n^6}{T},
\]
the proper weighted stock is \(\ge W_2 T/(Lq^3)\).
With \(w_2=r_{E_2-E_2}/|E_2|\), this supplies one
\(t\in E_2-E_2\) with \(t\ne0,s,-s\) and proper signed
stock \(T/(Lq^3)\). The two menu sets \(E,E_2\) may be
preassigned independently (or the latter chosen once \(s\)
is known), all on the same old alphabet \(B\) and at the
same physical real \(d\). In the near-sixth regime both menus
are subpower. The first book is now a true \(q\)-residue
rectangle with the two actual prescribed translations and
the uniquely lifted four old scores; its exact mixed integer
lag may still vary with its anchor. The second book remains
ordinary. This does not give a large repeated-lag score cube,
or give a second mixed-lag upper.
