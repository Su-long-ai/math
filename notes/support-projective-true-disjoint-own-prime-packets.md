# Real fixed cubic level with pairwise disjoint projective own-prime packets

**Status:** an asymptotic physical obstruction at linear roster width. No super-fifth counterexample, no obstruction to a genuinely superlinear-width argument, and no claim about every independently sampled extra prime of the main corpus.

The assumptions of the [repeated original quadratic mark decoder](original-repeated-quadratic-marks-projective-decoder.md) alone do not force even two different rows to share a prime name. This holds with the true common small cubic mark of the [own-quadratic supplier](original-own-quadratic-chord-defect-marks.md), with the full ambient signed root and cubic-score mask at *every own prime*, and after the CRT product has exceeded the genuine rational-readout height.

For any fixed depressed integral \(f(X)=X^3+\kappa X\), \(0<\sigma<1,\ \beta>0\), and any fixed integer \(J\ge4\), there are arbitrarily large \(n\) and a single true root set of size \(n\), height \(M\asymp n^{1+\beta}\), with \(\asymp n\) mutually root-private ordered quartets at one common exact nonzero level \(t\). There is a genuine prime \(\ell\asymp n^\sigma\) dividing \(t\). There are the same distinct nonnegative labels \(\lambda_1,\ldots,\lambda_J\) of polylogarithmic size for all rows and \(J\) genuine own primes \(p_{R,j}\asymp n^{1+\beta}\) on each row with
\[
  p_{R,j}\mid Q(R)+\lambda_j d(R)\ne0,\qquad p_{R,j}\nmid d(R).
\]
Each own name is the **unique** prime in that bank for its actual mark. Across different rows their entire packets are pairwise disjoint. Each of the four row's roots is signed raw- and \(f\)-score-isolated at each of its own primes in the whole constructed ambient set. Fix any \(C>1+\beta\) close enough that \(J(1+\beta)>3C\); the rational decoding theorem then applies to these same actual packets. None of these conditions is a common small menu of names.

## 1. A genuine row line

Put \(P\asymp n^{1+\beta}\). Choose a prime \(\ell\asymp n^\sigma\) and set \(a=\ell\). For a parameter \(s\in[P,2P]\cap\mathbf Z\), use the literal signed quartet
\[
 R_s=(3s+4a,\;6s-a;\;3s-4a,\;6s+a).
\]
All actual roots are positive and eventually on the strict tail. Direct expansion gives
\[
  t=f(3s+4a)+f(6s-a)-f(3s-4a)-f(6s+a)
    =6a(21a^2+\kappa),\qquad d=6a,\quad Q=24as .
\]
For large \(n\), \(t\ne0\), \(\ell\mid t\), and the exact rational ratio \(Q/d=4s\) is different for every row. Importantly,
\[
      Q+\lambda d=6a(4s+\lambda).
\tag{1}
\]
A prime \(4s+\lambda\) in the bank will be the only bank prime allowed by this true integer expression: \(6a=o(P)\).

## 2. One global tuple of labels by averaging, no prime-tuple assumption

Let \(H=\lfloor(\log P)^{2J}\rfloor\) and use \(0\le\lambda<H\). The ordinary prime number theorem, for example [the exact statement \(\pi(x)\sim x/\log x\) and its primary formalization](https://arxiv.org/abs/1608.02029), gives \(\gg P/\log P\) primes in \([5P,7P]\). For each such prime there are \(\gg H\) labels with \(\lambda\equiv p\bmod4\), placing \(s=(p-\lambda)/4\) in the required parameter interval. Thus with \(b(s)=\#\{\lambda:4s+\lambda\ \text{is prime in the bank}\}\) we have \(\sum_s b(s)\gg PH/\log P\). Jensen gives \(\sum_s b(s)^J\gg_J P H^J/(\log P)^J\). Repeated-label tuples contribute at most \(O_J(PH^{J-1})\), less than half. By averaging over the surviving fixed tuples there are \(J\) common distinct labels and
\[
                \gg_J P/(\log P)^J
\tag{2}
\]
parameters for which all \(p_{s,j}=4s+\lambda_j\) are genuine bank primes.

We may before this averaging exclude finitely many exceptional label values forcing an exact own signed root or score alias. Indeed upon substituting \(s=-\lambda/4\) the four affine forms in \(\lambda\) have slopes \(-3/4,-3/2\), and the within-slope offsets differ by \(8a\) and \(2a\); neither any two forms nor their negatives are identical. The same holds for their cubic scores, and the unary root and score forms are nonzero polynomials. Nonzero rational polynomials in \(\lambda\) of degree at most three have only boundedly many exact zeros. Clearing the fixed denominators, for each selected label all remaining own test integers have polynomial height, so at most \(O_J(1)\) primes of size \(\asymp P\) divide them. Remove the corresponding \(O_J(1)\) parameters in (2). One may likewise exclude own primes dividing the true \(t\). No existence theorem about any preassigned tuple of prime shifts is invoked.

The same proof works in any declared subset of this prime bank with \(\gg P/(\log P)^D\) members for fixed \(D\), on increasing the fixed polylogarithmic exponent of \(H\).

## 3. All ambient masks at once, and genuinely disjoint packets

Build a conflict graph on the surviving parameter set. Direct a conflict from \(s\) to \(s'\) if any of the fixed signed raw or score residues of one of its four roots (including the sign-ambiguous zero, already paid on its own row) is met by a root of \(R_{s'}\) modulo any of \(p_{s,j}\). A raw equation is linear in \(s'\) modulo \(p_{s,j}\), and a score equation is a cubic with nonzero leading coefficient because the two root slopes are \(3,6\) and the prime is large. Each has boundedly many solutions in an actual interval of length \(\le P<p_{s,j}\). The same directed bounded-degree count includes exact sharing of an integer root, which is linear, and any equality \(4s+\lambda_i=4s'+\lambda_j\), which determines at most one \(s'\) per \(i,j\). Thus each parameter emits \(O_J(1)\) conflicts; the undirected graph has bounded average degree and an independent subset of size \(\gg_J P/(\log P)^J\). Here one can use the elementary random-ordering independent set (one vertex chosen if it precedes all neighbours) and Jensen on degrees. One does not need every vertex to have small indegree.

Since \(\beta>0\), this independent pool is larger than \(n/4\). Select exactly \(n/4\) of the rows for \(n\) a multiple of four and let the ambient \(A\) be their \(n\) physical roots. They are globally root-private over the integers. Every own native prime now really isolates every required original root and score from **all** of \(A\), and no other row uses that prime in any of its \(J\) slots. By (1) the name at each slot is unique in the bank, so changing the allowed selection cannot give a sharing event. The \(J\)-prime product is \(\asymp P^J\gg M^3\) with the actual height \(M\asymp P\); this example is not below the decoder threshold. The common small \(\ell\mid t\) is not being inserted into the own-name packets or asserted to be ambient-injective itself (indeed the displayed same-row roots can alias at that small prime). There is no need for a transverse large-prime attachment not present in the repeated-mark theorem.

## 4. Limits and exact evidence

This gives \(\asymp n^2\) genuine eight-root ordered comparisons at the fixed exact level, and \(n/4\) different actual name vectors. It defeats any claim that the CRT read or many marks alone force frequent packet overlaps on every true level, even with the shared small cubic prime. It does **not** construct the needed wide hard level \(U\ge n^{1+\delta-o(1)}\), does not evaluate unrelated configurations in the whole ambient eighth moment, and does not exclude an entropy argument that uses genuinely superlinear width or additional independently verified marks.

The [exact fixture](../experiments/support-projective-disjoint-own-prime-packets.js) verifies 23 true rows on one exact level \(t=6382278\) at shared \(\ell=37\), 92 private positive roots and 115 distinct own primes, shared fixed five shifts, all required own ambient raw/score masks and a true CRT product above the cubic height. No heuristic assertion about prime tuples or a seed expansion is used.
