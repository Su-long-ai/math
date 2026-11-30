# Prime-power injectivity for the same fixed root set

Let \(A\subset[1,M]\), \(n=|A|\asymp M^{1/2}\), \(P=n^a\), and let
\(t\ge2\) be a fixed integer. Write
\(W_{p^t}=\#\{(x,y)\in A^2:x\ne y,\ x\equiv y\pmod {p^t}\}\).
Then uniformly for any fixed \(\eta>0\),
\[
\sum_{p\asymp P}W_{p^t}\ll_{t,\eta} M^\eta n^{3/2}\,M/P^t,
\qquad
\mathbb E_{p\asymp P}W_{p^t}\ll_{t,\eta} M^\eta n^{7/2}/P^{t+1}
\tag{1}
\]
(with a further logarithm absorbed by changing \(\eta\); if \(p^t>M\)
the corresponding count is zero). The primes may be restricted to
a fixed positive-density congruence family.

To prove this, for each fixed \(k\le M/P^t\) put
\(S_k=\{k p^t:p\asymp P\}\). A nonzero integer \(v\) has
\(O_{t,\eta}(M^\eta)\) representations as \(s-s'\) with
\(s,s'\in S_k\): after dividing by \(k\), choose the nonzero
signed divisor \(p-p'\) and solve the resulting polynomial equation
of degree \(t-1\). Its leading coefficient is nonzero. If
\(d(x)=|\{y\in A:y-x\in S_k\}|\), then
\[
\sum_{x\in A}d(x)^2
 =\sum_{x\in A}d(x)
   +\sum_{y\ne y'\in A}\#\{x\in A:y-x,y'-x\in S_k\}
\le \sum_x d(x)+O_{t,\eta}(M^\eta n^2).
\]
Cauchy gives \(\sum_x d(x)\ll_{t,\eta}M^\eta n^{3/2}\). Sum over \(k\)
and include both signs. For fixed \(k\), each positive difference
has at most one label \(p\) in \(S_k\), so this correctly includes
all prime multiplicities.

Thus if \(a(t+1)>5/2\), for most primes one may remove every
multiply occupied residue class modulo \(p^t\), losing only
\(o(n^{1-\delta})\) roots for sufficiently small \(\delta\). Indeed
the mean in (1) has exponent \(7/2-a(t+1)+O(\eta)<1\); use
Markov with a cutoff a fixed power of \(n\) below \(n\).
The all-zero root row modulo \(p\) can also be removed: each actual
positive root has \(O_a(1)\) such prime divisors, so its mean row
size is \(O_a(n\log n/P)\). Both deletions preserve a fixed
high set \(|F_A|\gg n^{1-\delta}\).

For \(t=2\) the threshold is \(a>5/6\). This applies to the
dominant-prime partial-transpose octagon construction. All true
\(p\)-chords there can consequently be required to have exact
valuation \(v_p(x^3-y^3)=1\): for nonzero row class \(r\) and
distinct roots, \(x-y\) is divisible by \(p\) but not \(p^2\), and
\(x^2+xy+y^2\equiv3r^2\not\equiv0\pmod p\). If
\(x=r+pu,y=r+pv\), their normalized chord residue is
\((x^3-y^3)/p\equiv3r^2(u-v)\pmod p\). With one endpoint and this residue
fixed, the other endpoint is then uniquely specified among retained roots.

This eliminates exact lift repetition, not additive correlation of lifted
digits across rows. In fact a single prime allows all these normalized
chord residues to concentrate in the same small set despite full
\(p^2\)-injectivity. For \(1\le D<p/3\), prescribe the \(p-1\) nonzero
rows
\[
A_r=\{r+p u:0\le u<p,\quad 3r^2u\bmod p\in\{0,\ldots,D-1\}\}.
\]
The full set has \((p-1)D\) positive distinct roots below \(p^2\), each
with a distinct \(p^2\) class, and degree \(D\) in every used row.
Every normalized chord residue of every row lies in the common interval
\(\{-(D-1),\ldots,D-1\}\bmod p\). Thus any proof of generic lift expansion
must use stronger data than injectivity and the row cap at one prime.
