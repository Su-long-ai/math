# One fresh small prime, even with all real recuts, need not decode the actual target

This is an explicit growing test of the gap between residue completion and physical completion in the [five-root three-forecast decoder](https://github.com/Su-long-ai/math/blob/a5abdfabb84d38de81ccea8ac12035bbad4d7245/notes/original-five-root-three-recut-forecast-prime.md). It lives at critical height \(M\asymp n^2\) with a true old \(p\asymp n,\ p\mid t\), and on input roots with signed raw and signed individual cube-score injection at that **same old prime**. It is not a genuinely hard high-excess roster. Its ternary level is the already paid perfect cube class. It refutes a standalone subpower physical lift count from a single small fresh prime, not a multiple-prime CRT decoder or an upper on the hard residual.

## 1. The actual source and old prime

Use \(f(x)=x^3\), take a sufficiently large prime \(p\equiv1\bmod3\), and let \(z\in[2,p-1]\) represent a primitive cube root of unity modulo \(p\). Thus \(p\mid z^2+z+1\), so \(z\to\infty\) along these primes. Set the old exact nonzero carry \(t=z^3-1\) and the source
\[
 E=(7z-2,\ 9z-2;\ 5z,\ 8z-1).
\]
The four entries are positive and distinct from each other and \(z\) for \(z\ge2\). The exact linear-form identity
\[
 (7z-2)^3-(9z-2)^3-(5z)^3+(8z-1)^3=z^3-1
\]
puts this source at the real level \(t\), with \(p\mid t\). The five actual prefix scores reduce, in the basis \(1,z\) modulo \(z^2+z+1\), to
\[
 629+378z,\quad 1207+594z,\quad 125,\quad 703+216z,\quad 1.
\]
These are nonzero and pairwise different even up to sign in \(\mathbb Q[Z]/(Z^2+Z+1)\). The analogous raw statement follows directly from the five linear forms. Excluding the finitely many prime divisors of their nonzero fixed signed-difference/individual norms gives both genuine signed injections at the actual \(p\).

## 2. A whole physical progression of different targets in one fresh-prime cell

For a positive integer parameter \(s\ge2\), put
\[
 w_s=9s^4,\quad l_s=1+9s^3,\quad m_s=9s^4+3s,\qquad
 F_s=(z,w_s;l_s,m_s).
\]
The [classical Mahler identity](https://www.ams.org/mcom/2007-76-259/S0025-5718-07-01947-3/S0025-5718-07-01947-3.pdf) at the negative parameter, or direct expansion, gives \(w_s^3+l_s^3-m_s^3=1\). Thus all these true rows have exact carry \(t\) and identical actual first head \(z\).

For each of \(E,F_2\), check all four orientations preserving the two real signs:
\[
 (x,y;u,v),\quad (x,u;y,v),\quad (v,u;y,x),\quad (v,y;u,x).
\]
Every one of the sixteen ordered pairs of such recuts is on the exact live horizontal chart for sufficiently large \(z\). Indeed the source upper gaps have respective \(z\)-slopes \(-2,2,3,-1\); lower gaps have slopes \(-3,1,2,-2\). In the corresponding target lists, upper gaps have slopes \(1,1,0,0\) and lower gaps \(0,0,-1,-1\). Thus all cross-gap differences are nonzero polynomials. The source gap products have degree two and are nonzero, while the target products have degree one. The source upper cubic scores have leading coefficients \(-386,218,387,-217\), distinct from the target cubic leading coefficients \(1,1,0,0\). These observations check all exact required factors \(jkrs\,\Delta j\,\Delta k\,\Delta G\,\Delta(jk)\), including the present fourth recut and roles swapped. They also keep every actual chord score nonzero; any other fixed nonzero factors in the measurement chart can be included in the deletion. The leading coefficient \(p_2-p_1\) in the cited seven-residue decoder is nonzero by the four actual distinct source roots.

Fix any \(0<\sigma<1/2\). Choose a fresh prime \(q\in[p^\sigma,2p^\sigma]\) not dividing \(t\) or those exact nonzero factors at \(F_2\), and distinct from \(p\). This excludes \(O_\sigma(1)\) primes from the interval, since there are a fixed number of polynomial-height actual factors. Keep all \(s\equiv2\bmod q\) in \(2\le s\le\sqrt p/2\). Every physical coordinate of \(F_s\) then has its **same real seed's specified residue mod \(q\)** (it is not a formal independent residue), and all sixteen exact live horizontal observations retain their prescribed common field values. For any particular three-recut forecast one may choose the three integer test values in these progressions *above* the possible real value range and with polynomial height, while imposing the cited deterministic global legality. Indeed take a Cartesian box of such lifts of side \(\gg M^{20}/q\), and exclude the degree-bounded nonzero integer eliminants for all \(O(M^5)\) admissible prefixes. The elementary polynomial root bound in the box shows that these exclusions occupy \(o(1)\) of it. Thus the common \(q\) divides the required **nonzero** prefix integer, without invoking any zero exact numerator. The field-value assertion itself works for all sixteen honestly measured recuts and also for their symmetric source/target reversal.

## 3. The family persists on one old signed-injective input of size \(n\asymp p\)

There are \(\gg_\sigma \sqrt p/q\) retained parameters before old aliases. They are distinct modulo \(p\). Each of the three moving raw coordinates and each of its cubes is a fixed-degree polynomial in \(s\), nonconstant modulo \(p\) for sufficiently large \(p\). Their pairwise signed cube differences are also nonzero polynomials: two moving coordinates of different degrees have different cube degrees, and the two of degree four have the nonzero difference produced by \(m_s-w_s=3s\). Thus only \(O(1)\) parameters have an internal signed-score alias, zero score or a score aliased with one of the five prefix values. Across distinct parameters an individual signed score in one slot has \(O(1)\) preimages in each of the other slots. Consequently greedily taking a bounded-degree independent subfamily retains \(\gg_\sigma\sqrt p/q\) actual targets whose moving roots are all separated up to signed individual cube score. Raw signed injection follows as well since \(f\) is odd. Physical nonzero binary scores follow from the individual-score separation. The common actual head is the only retained repetition across the target rows, exactly as prescribed by the five-root decoder.

All these actual positive roots are at most \(p^2\) for sufficiently large \(p\): \(9s^4\le9p^2/16\), and the other terms are smaller. Their number is \(o(p)\). Put them in one \(A\subset [1,p^2]\), and extend \(A\) to \(n=\lfloor p/20\rfloor\) while retaining signed-score injectivity at \(p\): each used nonzero signed score forbids at most six base residues mod \(p\), so enough positive representatives remain. This is critical height \(M=p^2\asymp n^2\). The single honest source, target head, old and fresh primes, exact level, and one common forecast tuple therefore have at least
\[
                         \gg_\sigma n^{1/2-\sigma}
\]
actual full completions, on a true original input with the declared old-prime isolation. The larger set \(A\) is only to demonstrate the critical physical scale; it is not claimed to carry a fifth-power excess.

[BigInt regression](../experiments/check_support_single_fresh_prime_critical_obstruction.js) checks all sixteen recut pairs on the same physical tuples, the exact carry, old signed-score injection, and padding, at three explicit old primes. It does not certify a new signed lower or a high-width stock.